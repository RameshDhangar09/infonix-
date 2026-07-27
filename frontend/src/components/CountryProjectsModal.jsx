import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin } from "lucide-react";
import { useKiosk } from "@/context/KioskContext";
import { PRODUCTS } from "@/data/kioskData";

export default function CountryProjectsModal() {
  const { activeCountry, setActiveCountry, setActiveProject, t } = useKiosk();

  return (
    <AnimatePresence>
      {activeCountry && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-6"
          onClick={() => setActiveCountry(null)}
          data-testid="country-modal"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong relative max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-3xl"
          >
            <div className="flex items-start justify-between border-b border-white/10 p-6">
              <div>
                <div className="chip mb-2"><MapPin size={11} /> {activeCountry.name}</div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {activeCountry.name} — {activeCountry.projects.length} {t("projects.completed")}
                </h3>
              </div>
              <button
                onClick={() => setActiveCountry(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/70 hover:bg-white/10"
                data-testid="close-country-modal"
              >
                <X size={18} />
              </button>
            </div>
            <div className="max-h-[65vh] overflow-y-auto thin-scroll p-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {activeCountry.projects.map((p) => {
                  const product = PRODUCTS.find((x) => x.id === p.product);
                  return (
                    <button
                      key={p.id}
                      onClick={() => setActiveProject({ ...p, countryName: activeCountry.name, countryCode: activeCountry.code })}
                      className="group glass overflow-hidden rounded-2xl text-left transition-transform hover:-translate-y-1"
                      data-testid={`country-project-${p.id}`}
                    >
                      <div className="relative h-32 overflow-hidden">
                        <img src={product?.image} alt={p.client} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--bg-deep))] via-transparent to-transparent" />
                        <span className={`chip absolute left-2 top-2 ${p.brand === "hyt" ? "text-[hsl(var(--hyt-orange-hi))]" : "text-[hsl(var(--safop-blue-hi))]"}`}>
                          {p.brand === "hyt" ? "HYT" : "SAFOP"}
                        </span>
                      </div>
                      <div className="p-4">
                        <h4 className="font-display text-base font-semibold text-white">{p.client}</h4>
                        <p className="mt-0.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[hsl(var(--ink-dim))]">
                          {p.city} · {p.year}
                        </p>
                        <p className="mt-2 line-clamp-2 text-xs text-[hsl(var(--ink-mute))]">{p.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
