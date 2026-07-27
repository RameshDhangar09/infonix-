import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { translations, LANGUAGES } from "@/data/translations";

const KioskCtx = createContext(null);

export const KioskProvider = ({ children }) => {
  const [screen, setScreen] = useState("home");
  const [lang, setLang] = useState(() => {
    return sessionStorage.getItem("kiosk_lang") || "en";
  });
  const [showScreensaver, setShowScreensaver] = useState(true);
  const [activeCountry, setActiveCountry] = useState(null);
  const [activeProject, setActiveProject] = useState(null);
  const [activeProduct, setActiveProduct] = useState(null);
  const [projectFilter, setProjectFilter] = useState("all");
  const [productCategory, setProductCategory] = useState("all");

  useEffect(() => {
    sessionStorage.setItem("kiosk_lang", lang);
  }, [lang]);

  const goto = useCallback((s, opts = {}) => {
    setScreen(s);
    if (opts.projectFilter) setProjectFilter(opts.projectFilter);
    if (opts.productCategory) setProductCategory(opts.productCategory);
    setShowScreensaver(false);
  }, []);

  const t = useCallback(
    (path) => {
      const parts = path.split(".");
      let cur = translations[lang] || translations.en;
      for (const p of parts) {
        if (cur && cur[p] !== undefined) cur = cur[p];
        else return path;
      }
      return cur;
    },
    [lang]
  );

  const value = {
    screen, setScreen: goto,
    lang, setLang, languages: LANGUAGES,
    showScreensaver, setShowScreensaver,
    activeCountry, setActiveCountry,
    activeProject, setActiveProject,
    activeProduct, setActiveProduct,
    projectFilter, setProjectFilter,
    productCategory, setProductCategory,
    t,
  };
  return <KioskCtx.Provider value={value}>{children}</KioskCtx.Provider>;
};

export const useKiosk = () => {
  const v = useContext(KioskCtx);
  if (!v) throw new Error("useKiosk outside provider");
  return v;
};
