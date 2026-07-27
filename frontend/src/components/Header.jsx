import React, { useEffect, useState } from "react";
import { Home } from "lucide-react";
import { useKiosk } from "@/context/KioskContext";
import LanguageSelector from "@/components/LanguageSelector";

export default function Header() {
  const { setScreen } = useKiosk();
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      setTime(`${hh}:${mm}`);
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      className="glass-strong relative z-20 flex items-center justify-between px-8 py-4 lg:px-12"
      data-testid="kiosk-header"
    >
      <div className="flex items-center gap-5">
        <button
          onClick={() => setScreen("home")}
          className="group flex items-center gap-4 rounded-2xl px-2 py-1 transition-transform hover:scale-[1.02]"
          data-testid="brand-lockup"
        >
          <div className="flex h-11 items-center rounded-xl bg-white/90 px-3">
            <span className="font-display text-lg font-extrabold tracking-tight text-[hsl(26,91%,45%)]">
              HYT
            </span>
          </div>
          <span className="font-display text-2xl text-[hsl(var(--ink-dim))]">+</span>
          <div className="flex h-11 items-center rounded-xl bg-white/90 px-3">
            <span className="font-display text-lg font-extrabold tracking-tight text-[hsl(202,82%,42%)]">
              SAFOP
            </span>
          </div>
        </button>
        <div className="hidden md:block h-8 w-px bg-white/10" />
        <div className="hidden md:flex flex-col leading-tight">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[hsl(var(--ink-dim))]">
            Est. 1923 · 1977
          </span>
          <span className="text-sm font-medium text-[hsl(var(--ink-mute))]">
            Global Railway Technology
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <LanguageSelector />
        <div className="chip font-mono" data-testid="header-clock">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_theme(colors.emerald.400)]" />
          {time}
        </div>
        <button
          onClick={() => setScreen("home")}
          className="btn-neon flex h-11 w-11 items-center justify-center rounded-full bg-[hsl(var(--hyt-orange))] text-white"
          data-testid="home-icon-btn"
          title="Home"
        >
          <Home size={18} />
        </button>
      </div>
    </header>
  );
}
