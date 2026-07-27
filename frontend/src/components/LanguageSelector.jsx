import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Globe } from "lucide-react";
import { useKiosk } from "@/context/KioskContext";

export default function LanguageSelector() {
  const { lang, setLang, languages } = useKiosk();
  const [open, setOpen] = useState(false);
  const current = languages.find((l) => l.code === lang) || languages[0];

  return (
    <div className="relative" data-testid="language-selector">
      <button
        onClick={() => setOpen((v) => !v)}
        className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white transition-transform hover:scale-105"
        data-testid="lang-toggle"
      >
        <Globe size={16} className="text-[hsl(var(--safop-blue-hi))]" />
        <span className="text-lg leading-none">{current.flag}</span>
        <span className="font-medium">{current.code.toUpperCase()}</span>
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
            <motion.ul
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="glass-strong absolute right-0 top-full z-40 mt-2 flex min-w-[210px] flex-col overflow-hidden rounded-2xl p-2"
              data-testid="lang-dropdown"
            >
              {languages.map((l) => {
                const active = l.code === lang;
                return (
                  <li key={l.code}>
                    <button
                      onClick={() => {
                        setLang(l.code);
                        setOpen(false);
                      }}
                      data-testid={`lang-option-${l.code}`}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? "bg-[hsl(var(--hyt-orange))]/15 text-[hsl(var(--hyt-orange-hi))]"
                          : "text-white/85 hover:bg-white/5"
                      }`}
                    >
                      <span className="text-xl leading-none">{l.flag}</span>
                      <span className="flex-1 font-medium">{l.label}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                        {l.code}
                      </span>
                    </button>
                  </li>
                );
              })}
            </motion.ul>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
