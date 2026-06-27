import React from "react";
import { useLang } from "../i18n/LangContext";
import { MENU } from "../data/menu";
import { MenuCard } from "../components/MenuCard";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";

export const MenuPage = () => {
  const { t } = useLang();
  const cats = [
    { k: "mains", items: MENU.mains },
    { k: "snacks", items: MENU.snacks },
    { k: "desserts", items: MENU.desserts },
    { k: "drinks", items: MENU.drinks },
  ];
  return (
    <main data-testid="page-menu" className="bg-[#FDF6EC]">
      <section className="relative overflow-hidden border-b border-[#6B3A2A]/10 bg-[#2D6A4F] text-[#FDF6EC]">
        <div className="absolute inset-0 mn-grain opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <p className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#F4A261]">{t.nav.menu}</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold">{t.menu.title}</h1>
          <p className="mt-4 max-w-xl text-[#FDF6EC]/90">{t.menu.subtitle}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Tabs defaultValue="mains">
          <TabsList
            data-testid="menu-page-tabs"
            className="flex flex-wrap justify-start gap-2 bg-transparent p-0 h-auto"
          >
            {cats.map((c) => (
              <TabsTrigger
                key={c.k}
                value={c.k}
                data-testid={`menu-tab-${c.k}`}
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
      </section>
    </main>
  );
};
