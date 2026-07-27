import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useKiosk } from "@/context/KioskContext";
import WorldMap from "@/components/WorldMap";
import { STATS } from "@/data/kioskData";
import { ArrowRight, Package, Building2, FileText, Mail, Sparkles } from "lucide-react";

const QUICK = [
  { key: "products", label: "nav.products", icon: Package },
  { key: "projects", label: "nav.projects", icon: Building2 },
  { key: "catalogue", label: "nav.catalogue", icon: FileText },
  { key: "contact", label: "nav.contact", icon: Mail },
];

const FloatingPrompt = ({ text, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 12, scale: 0.94 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: -12, scale: 0.94 }}
    transition={{ duration: 0.5, delay }}
    className="glass-strong pointer-events-none absolute left-1/2 top-6 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-white shadow-[0_10px_40px_hsla(26,90%,50%,0.25)]"
  >
    <Sparkles size={14} className="text-[hsl(var(--hyt-orange-hi))]" />
    {text}
  </motion.div>
);

export default function HomeScreen() {
  const { setScreen, t } = useKiosk();
  const [promptIdx, setPromptIdx] = useState(0);
  const prompts = t("prompts");

  useEffect(() => {
    const id = setInterval(() => setPromptIdx((i) => (i + 1) % prompts.length), 4500);
    return () => clearInterval(id);
  }, [prompts.length]);

  return (
    <div className="mx-auto flex max-w-[1600px] flex-col gap-6" data-testid="home-screen">
      {/* Headline strip */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="chip mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--hyt-orange))]" />
            {t("home.eyebrow")}
          </span>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white lg:text-6xl">
            {t("home.title")}
          </h1>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-[hsl(var(--ink-mute))] lg:text-base">
          {t("home.sub")}
        </p>
      </div>

      {/* Map hero */}
      <div className="relative h-[540px] w-full lg:h-[640px]">
        <AnimatePresence mode="wait">
          <FloatingPrompt key={promptIdx} text={prompts[promptIdx]} delay={0.1} />
        </AnimatePresence>
        <WorldMap />
      </div>

      {/* Stats + Quick links */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="glass grid grid-cols-3 gap-2 rounded-3xl p-6">
          <StatBlock big={STATS.machines} label={t("home.countMachines")} accent="orange" />
          <StatBlock big={STATS.countries} label={t("home.countCountries")} accent="blue" />
          <StatBlock big={`${STATS.years}+`} label={t("home.countYears")} accent="orange" />
        </div>
        <div className="glass rounded-3xl p-4">
          <div className="mb-3 flex items-center justify-between px-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[hsl(var(--ink-dim))]">
              {t("home.quickLinks")}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {QUICK.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setScreen(key)}
                data-testid={`home-quick-${key}`}
                className="group flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3 text-left transition-all hover:border-[hsl(var(--hyt-orange))]/40 hover:bg-white/[0.06]"
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} className="text-[hsl(var(--hyt-orange-hi))]" />
                  <span className="text-sm font-semibold text-white">{t(label)}</span>
                </div>
                <ArrowRight size={16} className="text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const StatBlock = ({ big, label, accent }) => (
  <div className="relative rounded-2xl px-4 py-3">
    <div
      className={`font-display text-4xl font-bold lg:text-5xl ${
        accent === "orange" ? "text-[hsl(var(--hyt-orange-hi))]" : "text-[hsl(var(--safop-blue-hi))]"
      }`}
    >
      {big}
    </div>
    <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.2em] text-[hsl(var(--ink-dim))]">
      {label}
    </div>
  </div>
);
