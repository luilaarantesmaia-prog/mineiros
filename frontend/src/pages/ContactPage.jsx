import React from "react";
import { MapPin, Phone, Clock, Bus, Mail } from "lucide-react";
import { useLang } from "../i18n/LangContext";
import { GoogleRatingBadge } from "../components/GoogleRatingBadge";

const MAPS_EMBED =
  "https://www.google.com/maps?q=7542+Edmonds+St,+Burnaby,+BC+V3N+1B4&output=embed";
const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=7542+Edmonds+St,+Burnaby,+BC+V3N+1B4";

export const ContactPage = () => {
  const { t, lang } = useLang();
  const hours = [
    ["Mon", "10:00 – 18:00"],
    ["Tue", "10:00 – 20:00"],
    ["Wed", "10:00 – 20:00"],
    ["Thu", "10:00 – 20:00"],
    ["Fri", "10:00 – 20:00"],
    ["Sat", "09:00 – 20:00"],
    ["Sun", "09:00 – 19:00"],
  ];
  return (
    <main data-testid="page-contact" className="bg-[#FDF6EC]">
      <section className="relative overflow-hidden bg-[#2D6A4F] text-[#FDF6EC]">
        <div className="absolute inset-0 mn-grain opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <p className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#F4A261]">{t.nav.contact}</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold">{t.contact.title}</h1>
          <p className="mt-4 max-w-xl text-[#FDF6EC]/90">{t.contact.subtitle}</p>
          <div className="mt-6"><GoogleRatingBadge dark /></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2 space-y-6">
          <div data-testid="contact-address" className="rounded-2xl bg-white p-6 mn-shadow-card border border-[#6B3A2A]/10">
            <div className="inline-flex items-center gap-2 text-[#2D6A4F]"><MapPin className="h-4 w-4" /><span className="font-ui text-[11px] font-bold uppercase tracking-[0.2em]">{t.contact.addressTitle}</span></div>
            <p className="mt-3 font-display text-xl text-[#2D6A4F]">7542 Edmonds St</p>
            <p className="text-[#6B3A2A]/80">Burnaby, BC V3N 1B4 · Canada</p>
            <a
              data-testid="contact-directions"
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F4A261] px-4 py-2 font-ui text-xs font-bold uppercase tracking-wider text-white hover:bg-[#E08B49]"
            >
              {t.contact.directions}
            </a>
          </div>
          <div data-testid="contact-phone" className="rounded-2xl bg-white p-6 mn-shadow-card border border-[#6B3A2A]/10">
            <div className="inline-flex items-center gap-2 text-[#2D6A4F]"><Phone className="h-4 w-4" /><span className="font-ui text-[11px] font-bold uppercase tracking-[0.2em]">{t.contact.phoneTitle}</span></div>
            <div className="mt-3 space-y-1 font-display text-lg text-[#2D6A4F]">
              <a href="tel:+12368675620" className="block hover:text-[#F4A261]">(236) 867-5620</a>
              <a href="tel:+12364532121" className="block hover:text-[#F4A261]">(236) 453-2121</a>
            </div>
            <a href="mailto:contato@mineirosbrazilianbistro.com" className="mt-3 inline-flex items-center gap-2 text-sm text-[#6B3A2A] hover:text-[#2D6A4F]">
              <Mail className="h-4 w-4" /> contato@mineirosbrazilianbistro.com
            </a>
          </div>
          <div data-testid="contact-hours" className="rounded-2xl bg-white p-6 mn-shadow-card border border-[#6B3A2A]/10">
            <div className="inline-flex items-center gap-2 text-[#2D6A4F]"><Clock className="h-4 w-4" /><span className="font-ui text-[11px] font-bold uppercase tracking-[0.2em]">{t.contact.hoursTitle}</span></div>
            <ul className="mt-3 divide-y divide-[#6B3A2A]/10">
              {hours.map(([d, h]) => (
                <li key={d} className="flex items-center justify-between py-2 text-sm">
                  <span className="font-ui font-bold uppercase tracking-wider text-[#6B3A2A]">{d}</span>
                  <span className="text-[#6B3A2A]/80">{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#FDF6EC] px-3 py-2 text-xs text-[#6B3A2A]">
              <Bus className="h-4 w-4 text-[#2D6A4F]" />
              {lang === "pt" ? "Próximo à SkyTrain Edmonds Station." : "Close to Edmonds SkyTrain Station."}
            </div>
          </div>
        </div>
        <div className="lg:col-span-3">
          <div className="overflow-hidden rounded-3xl border border-[#6B3A2A]/10 mn-shadow-card bg-white">
            <iframe
              data-testid="contact-map"
              title="Mineiros Map"
              src={MAPS_EMBED}
              width="100%"
              height="100%"
              style={{ minHeight: 520, border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
  );
};
