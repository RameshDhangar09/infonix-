import React from "react";
import { useKiosk } from "@/context/KioskContext";
import { Globe2, Info, Package, Film, Building2, FileText, Mail, HomeIcon } from "lucide-react";

const NAV = [
  { key: "home", icon: HomeIcon, path: "nav.home" },
  { key: "about", icon: Info, path: "nav.about" },
  { key: "products", icon: Package, path: "nav.products" },
  { key: "videos", icon: Film, path: "nav.videos" },
  { key: "projects", icon: Building2, path: "nav.projects" },
  { key: "catalogue", icon: FileText, path: "nav.catalogue" },
  { key: "contact", icon: Mail, path: "nav.contact" },
];

export default function Footer() {
  const { screen, setScreen, t } = useKiosk();
  return (
    <footer
      className="glass-strong relative z-20 flex items-center justify-center gap-2 px-4 py-3 lg:gap-3 lg:px-8"
      data-testid="kiosk-footer"
    >
      {NAV.map(({ key, icon: Icon, path }) => {
        const active = screen === key;
        return (
          <button
            key={key}
            onClick={() => setScreen(key)}
            data-testid={`nav-${key}`}
            className={`group relative flex min-w-[112px] flex-col items-center gap-1 rounded-2xl px-5 py-3 transition-all duration-300 ${
              active
                ? "bg-[hsl(var(--hyt-orange))] text-white shadow-[0_10px_30px_-8px_hsla(26,91%,55%,0.55)]"
                : "text-[hsl(var(--ink-mute))] hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon size={18} strokeWidth={active ? 2.4 : 1.8} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em]">
              {t(path)}
            </span>
            {active && (
              <span className="absolute -top-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white shadow-[0_0_8px_white]" />
            )}
          </button>
        );
      })}
    </footer>
  );
}
