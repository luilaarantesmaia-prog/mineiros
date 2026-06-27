import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Truck, ChefHat, Utensils, Wallet } from "lucide-react";
import { useLang } from "../i18n/LangContext";
import { GoogleRatingBadge } from "../components/GoogleRatingBadge";
import { MenuCard } from "../components/MenuCard";
import { MENU, DELIVERY_LINKS } from "../data/menu";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";

const HERO_SLIDES = [
  { src: "https://images.unsplash.com/photo-1604908554007-9eb0ad99d8a0?auto=format&fit=crop&w=1800&q=80", alt: "Rabo de Boi" },
  { src: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1800&q=80", alt: "Feijoada" },
  { src: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1800&q=80", alt: "Picanha" },
  { src: "https://images.unsplash.com/photo-1559141680-d0bd7bc5af84?auto=format&fit=crop&w=1800&q=80", alt: "Pão de Queijo" },
  { src: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1800&q=80", alt: "Coxinha" },
  { src: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1800&q=80", alt: "Pudim" },
];

const STORY_IMG =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80";
const GROCERY_IMG =
  "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1200&q=80";

const HeroCarousel = () => {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % HERO_SLIDES.length), 4500);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="absolute inset-0" data-testid="hero-carousel">
      {HERO_SLIDES.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={s.alt}
          loading={i === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-in-out ${
            i === active ? "opacity-80" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1B4332] via-[#2D6A4F]/85 to-[#2D6A4F]/40" />
      <div className="absolute inset-0 mn-grain opacity-40" />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 lg:left-auto lg:right-8 lg:translate-x-0">
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.src}
            data-testid={`hero-dot-${i}`}
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === active ? "w-8 bg-[#F4A261]" : "w-2.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const Hero = () => {
  const { t } = useLang();
  return (
    <section data-testid="home-hero" className="relative isolate overflow-hidden bg-[#1B4332]">
      <HeroCarousel />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32 lg:px-8">
        <div className="max-w-3xl text-[#FDF6EC] mn-fade-up">
          <div className="flex flex-wrap items-center gap-3">
            <GoogleRatingBadge dark />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-ui text-[11px] font-bold uppercase tracking-[0.18em]">
              Burnaby BC · est. 2018
            </span>
          </div>
          <p className="mt-6 font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#F4A261]">
            {t.hero.kicker}
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-base sm:text-lg text-[#FDF6EC]/90 leading-relaxed">
            {t.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              data-testid="hero-cta-order"
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#F4A261] px-6 py-3 font-ui text-sm font-bold uppercase tracking-wider text-white hover:bg-[#E08B49] transition-colors"
            >
              {t.hero.ctaOrder} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              data-testid="hero-cta-menu"
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 bg-white/5 backdrop-blur px-6 py-3 font-ui text-sm font-bold uppercase tracking-wider text-white hover:bg-white/15"
            >
              {t.hero.ctaMenu}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const Buffet = () => {
  const { t } = useLang();
  const steps = [
    { icon: ChefHat,  title: t.buffet.step1Title, body: t.buffet.step1 },
    { icon: Utensils, title: t.buffet.step2Title, body: t.buffet.step2 },
    { icon: Wallet,   title: t.buffet.step3Title, body: t.buffet.step3 },
  ];
  return (
    <section id="buffet" data-testid="home-buffet" className="bg-[#FDF6EC] mn-grain">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#F4A261]">{t.common.perKilo}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#2D6A4F]">{t.buffet.title}</h2>
          <p className="mt-3 text-[#6B3A2A]/80">{t.buffet.subtitle}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <div
              key={i}
              data-testid={`buffet-step-${i + 1}`}
              className="relative rounded-2xl border border-[#6B3A2A]/10 bg-white p-6 mn-shadow-card"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#2D6A4F] text-[#FDF6EC]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl text-[#2D6A4F]">{title}</h3>
              <p className="mt-2 text-sm text-[#6B3A2A]/80 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HighlightsTabs = () => {
  const { t } = useLang();
  const cats = [
    { k: "mains", items: MENU.mains.slice(0, 3) },
    { k: "snacks", items: MENU.snacks.slice(0, 3) },
    { k: "desserts", items: MENU.desserts.slice(0, 3) },
    { k: "drinks", items: MENU.drinks.slice(0, 3) },
  ];
  return (
    <section data-testid="home-menu-highlights" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#F4A261]">Cardápio · Menu</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#2D6A4F]">{t.menu.title}</h2>
            <p className="mt-3 text-[#6B3A2A]/80">{t.menu.subtitle}</p>
          </div>
          <Link
            data-testid="home-full-menu-link"
            to="/menu"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#2D6A4F] px-5 py-2.5 font-ui text-xs font-bold uppercase tracking-wider text-[#2D6A4F] hover:bg-[#2D6A4F] hover:text-white transition-colors"
          >
            {t.menu.fullMenu} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Tabs defaultValue="mains" className="mt-10">
          <TabsList
            data-testid="menu-tabs"
            className="flex flex-wrap justify-start gap-2 bg-transparent p-0 h-auto"
          >
            {cats.map((c) => (
              <TabsTrigger
                key={c.k}
                value={c.k}
                data-testid={`tab-${c.k}`}
                className="rounded-full border border-[#6B3A2A]/15 bg-white px-4 py-2 font-ui text-xs font-bold uppercase tracking-wider text-[#6B3A2A] data-[state=active]:bg-[#2D6A4F] data-[state=active]:text-white data-[state=active]:border-[#2D6A4F]"
              >
                {t.menu.tabs[c.k]}
              </TabsTrigger>
            ))}
          </TabsList>
          {cats.map((c) => (
            <TabsContent key={c.k} value={c.k} className="mt-8">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {c.items.map((it) => (
                  <MenuCard key={it.id} item={it} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

const Grocery = () => {
  const { t } = useLang();
  return (
    <section data-testid="home-grocery" className="bg-[#FDF6EC]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 md:items-center lg:px-8">
        <div className="order-2 md:order-1">
          <p className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#F4A261]">Mercadinho</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#2D6A4F]">{t.grocery.title}</h2>
          <p className="mt-3 max-w-md text-[#6B3A2A]/80">{t.grocery.subtitle}</p>
          <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-[#6B3A2A]">
            {t.grocery.items.map((g) => (
              <li key={g} className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 border border-[#6B3A2A]/10">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F4A261]" /> {g}
              </li>
            ))}
          </ul>
          <Link
            data-testid="grocery-cta"
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#2D6A4F] px-5 py-3 font-ui text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1B4332]"
          >
            {t.grocery.cta} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="order-1 md:order-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#6B3A2A]/10 mn-shadow-card">
            <img src={GROCERY_IMG} alt="Brazilian market" className="h-full w-full object-cover" />
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 font-ui text-[11px] font-bold uppercase tracking-wider text-[#2D6A4F] backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#F4A261]" /> Imported from Brazil
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Delivery = () => {
  const { t } = useLang();
  const partners = [
    { id: "ubereats", label: "Uber Eats", url: DELIVERY_LINKS.ubereats },
    { id: "skipthedishes", label: "SkipTheDishes", url: DELIVERY_LINKS.skipthedishes },
    { id: "doordash", label: "DoorDash", url: DELIVERY_LINKS.doordash },
  ];
  return (
    <section data-testid="home-delivery" className="bg-white border-y border-[#6B3A2A]/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#F4A261]">Delivery</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#2D6A4F]">{t.delivery.title}</h2>
            <p className="mt-1 text-sm text-[#6B3A2A]/70">{t.delivery.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {partners.map((p) => (
              <a
                key={p.id}
                data-testid={`delivery-${p.id}`}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#6B3A2A]/15 bg-[#FDF6EC] px-4 py-3 font-ui text-sm font-bold text-[#6B3A2A] hover:border-[#2D6A4F] hover:text-[#2D6A4F]"
              >
                <Truck className="h-4 w-4 text-[#F4A261]" /> {p.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const StorySnippet = () => {
  const { t } = useLang();
  return (
    <section data-testid="home-story" className="bg-[#2D6A4F] text-[#FDF6EC]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 md:items-center lg:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
          <img src={STORY_IMG} alt="Family kitchen" className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#F4A261]">{t.story.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold">{t.story.title}</h2>
          <p className="mt-4 text-[#FDF6EC]/90 leading-relaxed">{t.story.body}</p>
          <Link
            data-testid="home-story-cta"
            to="/story"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F4A261] px-5 py-3 font-ui text-xs font-bold uppercase tracking-wider text-[#2D6A4F] hover:bg-[#E08B49]"
          >
            {t.story.cta} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export const HomePage = () => {
  return (
    <main data-testid="page-home">
      <Hero />
      <HighlightsTabs />
      <Grocery />
      <Delivery />
      <Buffet />
      <StorySnippet />
    </main>
  );
};
