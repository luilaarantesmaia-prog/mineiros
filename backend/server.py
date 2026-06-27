from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
import resend
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend setup
resend.api_key = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
RESTAURANT_EMAIL = os.environ.get('RESTAURANT_EMAIL', 'contato@mineirosbrazilianbistro.com')

app = FastAPI(title="Mineiros Brazilian Bistro API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class CateringInquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    event_date: str
    guest_count: int
    event_type: Optional[str] = None
    message: Optional[str] = None
    language: Optional[str] = "pt"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class CateringInquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    event_date: str
    guest_count: int
    event_type: Optional[str] = None
    message: Optional[str] = None
    language: Optional[str] = "pt"


class CartOrder(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    items: list
    subtotal: float
    tax: float
    total: float
    customer_name: Optional[str] = None
    customer_email: Optional[EmailStr] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class CartOrderCreate(BaseModel):
    items: list
    subtotal: float
    tax: float
    total: float
    customer_name: Optional[str] = None
    customer_email: Optional[EmailStr] = None


# ---------- Helpers ----------
def _catering_email_html(inq: CateringInquiry) -> str:
    return f"""
    <html><body style='font-family: Arial, sans-serif; color:#6B3A2A; background:#FDF6EC; padding:24px;'>
      <table width='100%' cellpadding='0' cellspacing='0' style='max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #6B3A2A22;'>
        <tr><td style='background:#2D6A4F;padding:24px;color:#FDF6EC;'>
          <h1 style='margin:0;font-family:Georgia,serif;'>Nova Solicitação de Catering</h1>
          <p style='margin:4px 0 0;'>Mineiros Brazilian Bistro</p>
        </td></tr>
        <tr><td style='padding:24px;'>
          <p><strong>Nome:</strong> {inq.name}</p>
          <p><strong>E-mail:</strong> {inq.email}</p>
          <p><strong>Telefone:</strong> {inq.phone or '—'}</p>
          <p><strong>Data do Evento:</strong> {inq.event_date}</p>
          <p><strong>Número de Convidados:</strong> {inq.guest_count}</p>
          <p><strong>Tipo de Evento:</strong> {inq.event_type or '—'}</p>
          <p><strong>Mensagem:</strong><br/>{(inq.message or '—').replace(chr(10), '<br/>')}</p>
          <hr style='border:none;border-top:1px solid #6B3A2A22;margin:24px 0;'/>
          <p style='font-size:12px;color:#6B3A2A99;'>Recebido em {inq.created_at.isoformat()} • idioma: {inq.language}</p>
        </td></tr>
      </table>
    </body></html>
    """


async def _send_catering_email(inq: CateringInquiry) -> Optional[str]:
    api_key = os.environ.get('RESEND_API_KEY', '')
    if not api_key or api_key.startswith('re_placeholder'):
        logger.warning("RESEND_API_KEY not configured — skipping email send (saved to DB).")
        return None
    params = {
        "from": SENDER_EMAIL,
        "to": [RESTAURANT_EMAIL],
        "subject": f"[Catering] {inq.name} • {inq.guest_count} pessoas • {inq.event_date}",
        "html": _catering_email_html(inq),
        "reply_to": inq.email,
    }
    email = await asyncio.to_thread(resend.Emails.send, params)
    return email.get("id") if isinstance(email, dict) else None


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Mineiros Brazilian Bistro API"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "service": "mineiros-api"}


@api_router.post("/catering", response_model=CateringInquiry)
async def create_catering_inquiry(payload: CateringInquiryCreate):
    inq = CateringInquiry(**payload.model_dump())
    doc = inq.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.catering_inquiries.insert_one(doc)
    email_id = None
    try:
        email_id = await _send_catering_email(inq)
    except Exception as e:
        logger.error(f"Catering email failed: {e}")
    if email_id:
        await db.catering_inquiries.update_one({"id": inq.id}, {"$set": {"email_id": email_id}})
    return inq


@api_router.get("/catering", response_model=List[CateringInquiry])
async def list_catering_inquiries():
    docs = await db.catering_inquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for d in docs:
        if isinstance(d.get('created_at'), str):
            try:
                d['created_at'] = datetime.fromisoformat(d['created_at'])
            except Exception:
                pass
    return docs


@api_router.post("/orders", response_model=CartOrder)
async def create_order(payload: CartOrderCreate):
    order = CartOrder(**payload.model_dump())
    doc = order.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.orders.insert_one(doc)
    return order


@api_router.get("/orders", response_model=List[CartOrder])
async def list_orders():
    docs = await db.orders.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for d in docs:
        if isinstance(d.get('created_at'), str):
            try:
                d['created_at'] = datetime.fromisoformat(d['created_at'])
            except Exception:
                pass
    return docs


@api_router.get("/info")
async def restaurant_info():
    return {
        "name": "Mineiros Brazilian Bistro",
        "address": "7542 Edmonds St, Burnaby, BC V3N 1B4",
        "phones": ["(236) 867-5620", "(236) 453-2121"],
        "rating": 4.9,
        "reviews": 659,
        "instagram": "@mineirosbrazilian",
        "hours": {
            "Mon": "10:00 am – 6:00 pm",
            "Tue–Fri": "10:00 am – 8:00 pm",
            "Sat": "9:00 am – 8:00 pm",
            "Sun": "9:00 am – 7:00 pm",
        },
        "delivery": {
            "ubereats": "#",
            "skipthedishes": "#",
            "doordash": "#",
        },
        "clover_url": "#",
    }


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
