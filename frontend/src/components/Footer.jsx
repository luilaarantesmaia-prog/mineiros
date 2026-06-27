import React from "react";
import { Link } from "react-router-dom";
import { Phone, MapPin, Clock, Instagram } from "lucide-react";
import { useLang } from "../i18n/LangContext";
import { GoogleRatingBadge } from "./GoogleRatingBadge";

export const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="mt-24 bg-[#2D6A4F] text-[#FDF6EC]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#F4A261]">
              <img
                src="https://customer-assets.emergentagent.com/job_briefing-web-tool/artifacts/2wv7iark_Assets%20%20Mineiros%20%284%29.png"
                alt="Mineiros logo"
                className="h-10 w-10 object-contain"
                style={{ mixBlendMode: "screen" }}
              />
            </span>
            <div>
              <div className="font-display text-2xl font-bold">Mineiros Brazilian Bistro</div>
              <div className="font-ui text-[11px] uppercase tracking-[0.2em] text-[#FDF6EC]/70">{t.footer.tagline}</div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm text-[#FDF6EC]/80 leading-relaxed">{t.footer.built}</p>
          <div className="mt-6 flex items-center gap-3">
            <GoogleRatingBadge compact dark />
            <a
              data-testid="footer-ig-link"
              href="https://instagram.com/mineirosbrazilian"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-ui font-bold uppercase tracking-wider hover:bg-white/15"
            >
              <Instagram className="h-3.5 w-3.5" />
              @mineirosbrazilian
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#F4A261]">{t.contact.addressTitle}</h4>
          <p className="mt-3 inline-flex items-start gap-2 text-sm text-[#FDF6EC]/90">
            <MapPin className="mt-0.5 h-4 w-4 text-[#F4A261]" />
            7542 Edmonds St,<br />Burnaby, BC V3N 1B4
          </p>
          <h4 className="mt-6 font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#F4A261]">{t.contact.phoneTitle}</h4>
          <p className="mt-3 flex flex-col gap-1 text-sm text-[#FDF6EC]/90">
            <a data-testid="footer-phone-1" href="tel:+12368675620" className="inline-flex items-center gap-2 hover:text-[#F4A261]"><Phone className="h-4 w-4" /> (236) 867-5620</a>
            <a data-testid="footer-phone-2" href="tel:+12364532121" className="inline-flex items-center gap-2 hover:text-[#F4A261]"><Phone className="h-4 w-4" /> (236) 453-2121</a>
          </p>
        </div>
        <div>
          <h4 className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-[#F4A261]">{t.contact.hoursTitle}</h4>
          <ul className="mt-3 space-y-1.5 text-sm text-[#FDF6EC]/90">
            <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-[#F4A261]" /> Mon: 10:00 – 18:00</li>
            <li className="ml-6">Tue–Fri: 10:00 – 20:00</li>
            <li className="ml-6">Sat: 9:00 – 20:00</li>
            <li className="ml-6">Sun: 9:00 – 19:00</li>
          </ul>
          <Link
            data-testid="footer-menu-link"
            to="/menu"
            className="mt-6 inline-block rounded-full bg-[#F4A261] px-4 py-2 font-ui text-xs font-bold uppercase tracking-wider text-[#2D6A4F] hover:bg-[#E08B49]"
          >
            {t.menu.fullMenu}
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-[#FDF6EC]/70 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Mineiros Brazilian Bistro. {t.footer.rights}</p>
          <p className="font-ui uppercase tracking-[0.2em]">Burnaby · British Columbia · Canada</p>
        </div>
      </div>
    </footer>
  );
};
