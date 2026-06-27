import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, ShoppingBag, X, ChevronDown } from "lucide-react";
import { useLang } from "../i18n/LangContext";
import { useCart } from "../cart/CartContext";
import { GoogleRatingBadge } from "./GoogleRatingBadge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";

const LOGO_MARK = "https://customer-assets.emergentagent.com/job_briefing-web-tool/artifacts/2wv7iark_Assets%20%20Mineiros%20%284%29.png";

const Logo = () => (
  <Link to="/" data-testid="logo-home-link" className="flex items-center gap-2 group">
    <span className="relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#2D6A4F] mn-shadow-card">
      <img
        src={LOGO_MARK}
        alt="Mineiros logo"
        className="h-9 w-9 object-contain"
        style={{ mixBlendMode: "screen" }}
      />
      <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-[#F4A261] border-2 border-[#FDF6EC]" />
    </span>
    <div className="leading-tight">
      <div className="font-display text-lg sm:text-xl text-[#2D6A4F] font-bold tracking-tight">Mineiros</div>
      <div className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#6B3A2A]/70">Brazilian Bistro</div>
    </div>
  </Link>
);

const LanguageToggle = () => {
  const { lang, setLang } = useLang();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          data-testid="language-toggle-button"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#6B3A2A]/15 bg-white px-3 py-1.5 font-ui text-xs font-bold uppercase tracking-wider text-[#6B3A2A] hover:border-[#2D6A4F] transition-colors"
        >
          <span>{lang === "pt" ? "🇧🇷 PT" : "🇨🇦 EN"}</span>
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="font-ui">
        <DropdownMenuItem data-testid="lang-option-pt" onClick={() => setLang("pt")}>🇧🇷 Português</DropdownMenuItem>
        <DropdownMenuItem data-testid="lang-option-en" onClick={() => setLang("en")}>🇨🇦 English</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const NavLinks = ({ onClick, vertical }) => {
  const { t } = useLang();
  const items = [
    { to: "/menu", label: t.nav.menu, id: "nav-menu" },
    { to: "/catering", label: t.nav.catering, id: "nav-catering" },
    { to: "/story", label: t.nav.story, id: "nav-story" },
    { to: "/contact", label: t.nav.contact, id: "nav-contact" },
  ];
  return (
    <nav className={vertical ? "flex flex-col gap-2" : "hidden md:flex items-center gap-1"}>
      {items.map((it) => (
        <NavLink
          key={it.id}
          to={it.to}
          data-testid={it.id}
          onClick={onClick}
          className={({ isActive }) =>
            `relative px-3 py-2 rounded-full font-ui text-sm font-bold uppercase tracking-wider transition-colors ${
              isActive ? "text-[#2D6A4F]" : "text-[#6B3A2A] hover:text-[#2D6A4F]"
            }`
          }
        >
          {it.label}
        </NavLink>
      ))}
    </nav>
  );
};

export const Header = () => {
  const { t } = useLang();
  const { count, setOpen } = useCart();
  const [mobile, setMobile] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#6B3A2A]/10 bg-[#FDF6EC]/85 backdrop-blur-xl">
      <div className="hidden sm:flex items-center justify-center gap-3 bg-[#2D6A4F] px-4 py-1.5 text-[11px] font-ui font-bold uppercase tracking-[0.18em] text-[#FDF6EC]">
        <span>Buffet • À la carte • Delivery • Catering</span>
        <span className="opacity-50">|</span>
        <span>(236) 867-5620 · Burnaby BC</span>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Logo />
        <NavLinks />
        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <GoogleRatingBadge compact />
          </div>
          <LanguageToggle />
          <button
            data-testid="open-cart-button"
            onClick={() => setOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#2D6A4F] px-4 py-2 font-ui text-xs font-bold uppercase tracking-wider text-[#FDF6EC] hover:bg-[#1B4332] transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">{t.nav.orderOnline}</span>
            {count > 0 && (
              <span
                data-testid="cart-count-badge"
                className="absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F4A261] px-1 text-[10px] font-bold text-white border-2 border-[#FDF6EC]"
              >
                {count}
              </span>
            )}
          </button>
          <button
            data-testid="mobile-menu-toggle"
            className="md:hidden ml-1 rounded-full p-2 text-[#2D6A4F] hover:bg-[#2D6A4F]/10"
            onClick={() => setMobile((v) => !v)}
            aria-label="Menu"
          >
            {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {mobile && (
        <div data-testid="mobile-nav" className="md:hidden border-t border-[#6B3A2A]/10 bg-[#FDF6EC] px-4 py-4">
          <NavLinks vertical onClick={() => setMobile(false)} />
        </div>
      )}
    </header>
  );
};
