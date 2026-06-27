import React from "react";
import { Plus, Star } from "lucide-react";
import { useLang } from "../i18n/LangContext";
import { useCart } from "../cart/CartContext";
import { formatPrice } from "../i18n/translations";

export const MenuCard = ({ item }) => {
  const { lang, t } = useLang();
  const { addItem } = useCart();

  return (
    <article
      data-testid={`menu-card-${item.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-[#6B3A2A]/10 mn-shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-10px_rgba(45,106,79,0.25)]"
    >
      <div className="relative h-48 overflow-hidden bg-[#FDF6EC]">
        <img
          src={item.img}
          alt={item.name?.[lang] || item.id}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=70";
          }}
        />
        {item.popular && (
          <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#F4A261] px-2.5 py-1 font-ui text-[10px] font-bold uppercase tracking-wider text-white shadow">
            <Star className="h-3 w-3 fill-white text-white" />
            {t.common.mostPopular}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl text-[#2D6A4F] leading-tight">{item.name?.[lang]}</h3>
        <p className="mt-2 flex-1 text-sm text-[#6B3A2A]/80 leading-relaxed">{item.desc?.[lang]}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="font-ui text-xl font-bold text-[#6B3A2A]">{formatPrice(item.price)}</div>
          <button
            data-testid={`add-to-cart-${item.id}`}
            onClick={() => addItem(item)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2D6A4F] px-4 py-2 font-ui text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1B4332] transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            {t.common.addToCart}
          </button>
        </div>
      </div>
    </article>
  );
};
