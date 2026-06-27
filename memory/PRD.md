# Mineiros Brazilian Bistro — PRD

## Original problem statement
> "Siga esse briefing e crie um site" — Brief: Mineiros_Brazilian_Bistro_Website_Brief.docx

## User-confirmed choices (Dec 2025)
- Clover Online Ordering URL: **placeholder `#`** (client will provide later)
- Cart: **full drawer-style real-time cart** that POSTs order to backend then redirects to Clover
- Food photography: client will provide later → Unsplash placeholders in `/app/frontend/src/data/menu.js`
- Catering form: save to MongoDB + send email via Resend
- Google 4.9 rating: static badge (no live API)

## Architecture
- **Backend (FastAPI)** — `/app/backend/server.py`
  - `GET /api/info` — restaurant data
  - `POST /api/catering` + `GET /api/catering` — inquiries (Mongo `catering_inquiries`)
  - `POST /api/orders` + `GET /api/orders` — placeholder orders (Mongo `orders`)
  - Resend integration (graceful skip when `RESEND_API_KEY` starts with `re_placeholder`)
- **Frontend (React 19 + Tailwind + shadcn)**
  - `LangProvider` (PT default / EN) — `/app/frontend/src/i18n/`
  - `CartProvider` (localStorage persisted) — `/app/frontend/src/cart/`
  - Routes: `/`, `/menu`, `/catering`, `/story`, `/contact`
  - Shadcn UI: Sheet (cart), DropdownMenu (lang), Tabs (menu), Calendar+Popover (catering date), Sonner (toasts)

## Brand
- Verde Minas `#2D6A4F`, Amarelo Quente `#F4A261`, Creme Manteiga `#FDF6EC`, Marrom Terroso `#6B3A2A`
- Fonts: Playfair Display (titles), Lato (body), Montserrat (UI badges)

## Implemented (Dec 2025)
- Bilingual PT/EN site with toggle
- Sticky header with 4.9 Google rating, cart count badge, language dropdown
- Home: hero, by-weight buffet explainer, menu highlights tabs, grocery, delivery partners, story snippet
- Menu page: 4 categories × full menu cards with "Most Popular" badges
- Catering page: 3-step process + form (name, email, phone, date picker, guests, type, message) with Resend email
- Story page (long-form, bilingual)
- Contact page: address, phones, hours, embedded Google Maps
- Cart drawer: items, qty +/-, remove, subtotal/tax/total, checkout via Clover (placeholder behavior)

## Verified
- Backend: 6/6 endpoints (iteration_1)
- Frontend: 9/10 flows (iteration_2). Catering happy-path submit not auto-tested (date picker a11y), but validation flow verified and backend POST already validated.

## Backlog
- **P0**: Replace `CLOVER_URL` constant (in `/app/frontend/src/data/menu.js`) with real Clover Online Ordering URL when client provides
- **P0**: Replace Unsplash image URLs with client-provided photography in `/app/frontend/src/data/menu.js` and `HomePage.jsx`
- **P0**: Real `RESEND_API_KEY` in `/app/backend/.env` + verify sender domain at resend.com
- **P1**: Add aria-labels / data-testid to day-picker day buttons (a11y + testability)
- **P1**: Instagram feed embed (currently static link only)
- **P1**: Live Google Reviews carousel (currently static 4.9 badge)
- **P2**: Admin route to list catering inquiries / orders
- **P2**: SEO meta tags, sitemap.xml, structured data (LocalBusiness)
