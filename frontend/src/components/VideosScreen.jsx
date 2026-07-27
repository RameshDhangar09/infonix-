import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VIDEOS } from "@/data/kioskData";
import { useKiosk } from "@/context/KioskContext";
import { Play, X } from "lucide-react";

export default function VideosScreen() {
  const { t } = useKiosk();
  const [active, setActive] = useState(null);

  return (
    <div className="mx-auto max-w-[1600px]" data-testid="videos-screen">
      <span className="chip mb-3">{t("videos.eyebrow")}</span>
      <h2 className="mb-6 font-display text-4xl font-semibold text-white lg:text-5xl">
        {t("videos.title")}
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {VIDEOS.map((v, i) => (
          <motion.button
            key={v.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="glass group relative aspect-video overflow-hidden rounded-3xl text-left"
            onClick={() => setActive(v)}
            data-testid={`video-${v.id}`}
          >
            <img src={v.thumb} alt={v.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--bg-deep))]/95 via-[hsl(var(--bg-deep))]/40 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--hyt-orange))] shadow-[0_0_30px_hsla(26,90%,55%,0.6)] transition-transform group-hover:scale-110">
                <span className="absolute inset-0 rounded-full bg-[hsl(var(--hyt-orange))] pin-pulse" />
                <Play size={22} className="relative fill-white text-white translate-x-0.5" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h4 className="font-display text-lg font-semibold text-white">{v.title}</h4>
              <p className="mt-1 text-xs font-mono uppercase tracking-[0.16em] text-white/60">{v.duration}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-8"
            onClick={() => setActive(null)}
            data-testid="video-modal"
          >
            <button
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white"
              onClick={() => setActive(null)}
            >
              <X size={18} />
            </button>
            <div className="aspect-video w-full max-w-5xl overflow-hidden rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${active.youtube}?autoplay=1`}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
