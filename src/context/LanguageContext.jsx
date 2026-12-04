import { createContext, useContext, useEffect, useState } from "react";
import translations from "../data/translations";

const STORAGE_KEY = "portfolio-language";
const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === "am" || saved === "en" ? saved : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (newLanguage) => {
    if (newLanguage !== "en" && newLanguage !== "am") return;
    setLanguage(newLanguage);
    try {
      localStorage.setItem(STORAGE_KEY, newLanguage);
    } catch {
      // Ignore storage write errors
    }
  };

  const t = translations[language] || translations.en;

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
