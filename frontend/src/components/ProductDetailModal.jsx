import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useKiosk } from "@/context/KioskContext";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "specs", label: "Specifications" },
  { id: "applications", label: "Applications" },
  { id: "video", label: "Video" },
];

export default function ProductDetailModal() {
  const { activeProduct, setActiveProduct } = useKiosk();
  const [tab, setTab] = useState("overview");
  if (!activeProduct) return null;

  return (
    <AnimatePresence>
      {activeProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[55] flex items-center justify-center bg-black/75 backdrop-blur-md p-6"
          onClick={() => setActiveProduct(null)}
          data-testid="product-modal"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong relative max-h-[88vh] w-full max-w-5xl overflow-hidden rounded-3xl"
          >
            <div className="relative h-64 overflow-hidden">
              <img src={activeProduct.image} alt={activeProduct.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--bg-deep))] via-[hsl(var(--bg-deep))]/40 to-transparent" />
              <button
                onClick={() => setActiveProduct(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                data-testid="close-product-modal"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className={`chip mb-2 ${activeProduct.brand === "hyt" ? "text-[hsl(var(--hyt-orange-hi))]" : "text-[hsl(var(--safop-blue-hi))]"}`}>
                  {activeProduct.brand === "hyt" ? "HYT" : "SAFOP"}
                </span>
                <h3 className="font-display text-3xl font-semibold text-white">{activeProduct.name}</h3>
                <p className="mt-1 text-sm text-white/70">{activeProduct.tagline}</p>
              </div>
            </div>

            <div className="flex gap-1 overflow-x-auto border-b border-white/10 px-4 pt-2 thin-scroll">
              {TABS.map((tt) => (
                <button
                  key={tt.id}
                  onClick={() => setTab(tt.id)}
                  className={`whitespace-nowrap rounded-t-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    tab === tt.id
                      ? "bg-white/[0.05] text-white border-b-2 border-[hsl(var(--hyt-orange))]"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {tt.label}
                </button>
              ))}
            </div>

            <div className="max-h-[calc(88vh-22rem)] overflow-y-auto thin-scroll p-6">
              {tab === "overview" && (
                <p className="text-sm leading-relaxed text-[hsl(var(--ink-mute))] lg:text-base">{activeProduct.overview}</p>
              )}
              {tab === "features" && (
                <ul className="space-y-2">
                  {activeProduct.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[hsl(var(--ink-mute))]">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[hsl(var(--hyt-orange))]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              )}
              {tab === "specs" && (
                <table className="w-full text-sm">
                  <tbody>
                    {activeProduct.specs.map(([k, v]) => (
                      <tr key={k} className="border-b border-white/5">
                        <td className="py-2 pr-4 text-[hsl(var(--ink-dim))]">{k}</td>
                        <td className="py-2 font-medium text-white">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {tab === "applications" && (
                <div className="flex flex-wrap gap-2">
                  {activeProduct.applications.map((a) => (
                    <span key={a} className="chip text-white/85">{a}</span>
                  ))}
                </div>
              )}
              {tab === "video" && (
                <div data-testid="product-video">
                  {activeProduct.video ? (
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-[0_0_60px_hsla(26,90%,50%,0.25)]">
                      <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${activeProduct.video}?rel=0&modestbranding=1`}
                        title={`${activeProduct.name} — video`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <p className="text-sm text-[hsl(var(--ink-mute))]">Video coming soon.</p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
