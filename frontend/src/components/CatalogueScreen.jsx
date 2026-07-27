import React from "react";
import { QRCodeSVG } from "qrcode.react";
import { useKiosk } from "@/context/KioskContext";
import { QR_TARGETS } from "@/data/kioskData";
import { Download, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

export default function CatalogueScreen() {
  const { t } = useKiosk();
  return (
    <div className="mx-auto max-w-[1400px]" data-testid="catalogue-screen">
      <span className="chip mb-3">{t("catalogue.eyebrow")}</span>
      <h2 className="mb-6 font-display text-4xl font-semibold text-white lg:text-5xl">{t("catalogue.title")}</h2>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="glass relative overflow-hidden rounded-3xl p-6"
        >
          <div className="relative h-[420px] overflow-hidden rounded-2xl bg-gradient-to-br from-[hsl(217,50%,15%)] to-[hsl(216,55%,8%)] p-8">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-white/40">Product Catalogue</p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-white">HYT + SAFOP</h3>
              </div>
              <div className="chip">2026 Edition</div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1581093458791-9d42e04b16b1?w=900&q=80"
              alt="Catalogue"
              className="mt-6 h-56 w-full rounded-xl object-cover"
            />
            <p className="mt-4 text-sm text-[hsl(var(--ink-mute))]">{t("catalogue.description")}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass flex flex-col items-center justify-center gap-5 rounded-3xl p-8 text-center"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <ArrowDown className="text-[hsl(var(--hyt-orange-hi))]" size={22} />
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-white/60">{t("catalogue.scan")}</p>
          </motion.div>
          <div className="relative rounded-2xl bg-white p-4 shadow-[0_0_60px_hsla(26,90%,55%,0.3)]">
            <QRCodeSVG value={QR_TARGETS.catalogue} size={220} bgColor="#ffffff" fgColor="#0A1428" level="H" />
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-[hsl(var(--hyt-orange))]/40" />
          </div>
          <a
            href={QR_TARGETS.catalogue}
            className="btn-neon inline-flex items-center gap-2 rounded-full bg-[hsl(var(--hyt-orange))] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <Download size={16} /> {t("catalogue.scan")}
          </a>
        </motion.div>
      </div>
    </div>
  );
}
