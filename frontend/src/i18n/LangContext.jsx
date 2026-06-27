import React, { createContext, useContext, useEffect, useState } from "react";
import { translations } from "./translations";

const LangContext = createContext({ lang: "pt", setLang: () => {}, t: translations.pt });

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "pt";
    return localStorage.getItem("mn_lang") || "pt";
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("mn_lang", lang);
      document.documentElement.lang = lang === "pt" ? "pt-BR" : "en-CA";
    }
  }, [lang]);

  const value = { lang, setLang, t: translations[lang] || translations.pt };
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);
