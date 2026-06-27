import React from "react";
import { useLang } from "../i18n/LangContext";
import { GoogleRatingBadge } from "../components/GoogleRatingBadge";

const IMG1 = "https://customer-assets.emergentagent.com/job_briefing-web-tool/artifacts/6uaqse5f_Tratamento%20Profissional%20da%20Foto.jpg";
const IMG2 = "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80";
const IMG3 = "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=80";

export const StoryPage = () => {
  const { t, lang } = useLang();
  return (
    <main data-testid="page-story" className="bg-[#FDF6EC]">
      <section className="relative overflow-hidden bg-[#2D6A4F] text-[#FDF6EC]">
        <div className="absolute inset-0 mn-grain opacity-30" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 md:items-center lg:px-8">
          <div>
            <p className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-[#F4A261]">{t.story.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold">{t.story.title}</h1>
            <p className="mt-4 max-w-xl text-[#FDF6EC]/90 leading-relaxed">{t.story.body}</p>
            <div className="mt-6"><GoogleRatingBadge dark /></div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <img src={IMG1} alt="Family" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <article className="prose max-w-none">
          <h2 className="font-display text-3xl text-[#2D6A4F]">
            {lang === "pt" ? "Receitas que atravessaram o oceano" : "Recipes that crossed the ocean"}
          </h2>
          <p className="mt-4 text-[#6B3A2A]/90 leading-relaxed">
            {lang === "pt"
              ? "Crescemos comendo feijão tropeiro, frango com quiabo e pão de queijo no café da manhã. Quando nos mudamos para Burnaby, percebemos que faltava aqui um pedacinho de Minas. Foi assim que, em 2018, abrimos as portas do Mineiros — não como restaurante, mas como uma extensão da nossa casa."
              : "We grew up eating feijão tropeiro, chicken with okra and pão de queijo for breakfast. When we moved to Burnaby, we realized this corner of Canada was missing a little bit of Minas. That's how, in 2018, we opened Mineiros — not as a restaurant, but as an extension of our home."}
          </p>
          <div className="my-10 grid gap-6 md:grid-cols-2">
            <img src={IMG2} alt="Cooking" className="aspect-[4/3] w-full rounded-2xl object-cover mn-shadow-card" />
            <img src={IMG3} alt="Dishes" className="aspect-[4/3] w-full rounded-2xl object-cover mn-shadow-card" />
          </div>
          <p className="text-[#6B3A2A]/90 leading-relaxed">
            {lang === "pt"
              ? "Hoje servimos mais de 600 famílias por mês, com 4.9 estrelas no Google e o orgulho de mostrar que a comida mineira é tão acolhedora quanto a nossa gente. Seja bem-vindo à nossa mesa."
              : "Today we serve over 600 families every month, with a 4.9-star Google rating and the pride of showing how warm Mineiro food can be — just like our people. Welcome to our table."}
          </p>
        </article>
      </section>
    </main>
  );
};
