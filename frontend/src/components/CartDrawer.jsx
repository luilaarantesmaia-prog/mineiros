import React from "react";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "../components/ui/sheet";
import { useCart } from "../cart/CartContext";
import { useLang } from "../i18n/LangContext";
import { formatPrice } from "../i18n/translations";
import { CLOVER_URL } from "../data/menu";
import { toast } from "sonner";

export const CartDrawer = () => {
  const { t, lang } = useLang();
  const { items, open, setOpen, updateQty, removeItem, subtotal, tax, total } = useCart();

  const handleCheckout = async () => {
    try {
      const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
      await fetch(`${API}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ id: i.id, name: i.name?.[lang] || i.id, qty: i.qty, price: i.price })),
          subtotal,
          tax,
          total,
        }),
      });
    } catch (err) {
      console.error("order save failed", err);
    }
    if (CLOVER_URL && CLOVER_URL !== "#") {
      window.location.href = CLOVER_URL;
    } else {
      toast.message(lang === "pt" ? "Checkout via Clover" : "Clover Checkout", {
        description:
          lang === "pt"
            ? "O link do Clover ainda não está ativo. Seu pedido foi salvo para retomarmos depois."
            : "The Clover URL is not yet active. Your order was saved so we can resume later.",
      });
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        data-testid="cart-drawer"
        className="w-full sm:max-w-md flex flex-col bg-white p-0 border-l border-[#6B3A2A]/15"
      >
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-[#6B3A2A]/10 text-left">
          <SheetTitle className="font-display text-2xl text-[#2D6A4F]">{t.cart.title}</SheetTitle>
          <SheetDescription className="font-body text-[#6B3A2A]/70 text-sm">
            Mineiros Brazilian Bistro • Burnaby BC
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div data-testid="cart-empty" className="flex h-full flex-col items-center justify-center text-center py-16">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#FDF6EC] text-[#2D6A4F]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-xl text-[#2D6A4F]">{t.cart.empty}</h3>
              <p className="mt-1 text-sm text-[#6B3A2A]/70">{t.cart.emptyCta}</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  data-testid={`cart-item-${item.id}`}
                  className="flex gap-3 rounded-2xl border border-[#6B3A2A]/10 bg-[#FDF6EC]/50 p-3"
                >
                  <img src={item.img} alt="" className="h-20 w-20 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-base text-[#2D6A4F] leading-tight">
                        {item.name?.[lang] || item.name?.pt}
                      </h4>
                      <button
                        data-testid={`cart-remove-${item.id}`}
                        onClick={() => removeItem(item.id)}
                        className="text-[#6B3A2A]/50 hover:text-[#2D6A4F]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#6B3A2A]/15 bg-white">
                        <button
                          data-testid={`cart-decrease-${item.id}`}
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="px-2 py-1 text-[#2D6A4F] hover:text-[#1B4332]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2 font-ui text-sm font-bold text-[#6B3A2A]">{item.qty}</span>
                        <button
                          data-testid={`cart-increase-${item.id}`}
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="px-2 py-1 text-[#2D6A4F] hover:text-[#1B4332]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="font-ui text-base font-bold text-[#6B3A2A]">
                        {formatPrice(item.price * item.qty)}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#6B3A2A]/10 bg-[#FDF6EC]/60 px-6 py-5 space-y-3">
            <div className="flex items-center justify-between text-sm text-[#6B3A2A]/80">
              <span>{t.cart.subtotal}</span>
              <span className="font-ui font-bold">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-[#6B3A2A]/80">
              <span>{t.cart.tax}</span>
              <span className="font-ui font-bold">{formatPrice(tax)}</span>
            </div>
            <div className="mn-divider" />
            <div className="flex items-center justify-between">
              <span className="font-display text-lg text-[#2D6A4F]">{t.cart.total}</span>
              <span data-testid="cart-total" className="font-ui text-xl font-bold text-[#2D6A4F]">{formatPrice(total)}</span>
            </div>
            <button
              data-testid="checkout-clover-button"
              onClick={handleCheckout}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F4A261] py-4 font-ui text-base font-bold uppercase tracking-wider text-white hover:bg-[#E08B49] transition-colors"
            >
              {t.cart.checkout} <ArrowRight className="h-4 w-4" />
            </button>
            <button
              data-testid="cart-continue-button"
              onClick={() => setOpen(false)}
              className="w-full text-center text-xs font-ui font-bold uppercase tracking-wider text-[#2D6A4F]/70 hover:text-[#2D6A4F]"
            >
              {t.cart.continue}
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
