import { createContext, useContext, useState } from "react";
import translations from "./translations";

// 1. Create context
const LangContext = createContext();

// 2. Provider — wraps the whole app
export const LangProvider = ({ children }) => {
  // Read saved preference from localStorage, default English
  const [lang, setLang] = useState(
    () => localStorage.getItem("lang") || "en"
  );

  // Toggle between en ↔ hi
  const toggleLang = () => {
    const next = lang === "en" ? "hi" : "en";
    localStorage.setItem("lang", next);
    setLang(next);
    // Switch Devanagari font on body when Hindi is active
    document.body.setAttribute("data-lang", next);
  };

  // t = current translations object (en or hi)
  const t = translations[lang];

  return (
    <LangContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

// 3. Custom hook — use this everywhere
export const useLang = () => useContext(LangContext);
