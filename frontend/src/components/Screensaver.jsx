import React from "react";
import { motion } from "framer-motion";
import { useKiosk } from "@/context/KioskContext";

export default function Screensaver() {
  const { setShowScreensaver, t } = useKiosk();

  return (
    <motion.div
      onClick={() => setShowScreensaver(false)}
      onTouchStart={() => setShowScreensaver(false)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[60] flex cursor-pointer flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(1000px 700px at 30% 20%, hsla(202,90%,25%,0.6), transparent 60%), radial-gradient(900px 600px at 80% 90%, hsla(26,90%,35%,0.4), transparent 60%), hsl(216, 60%, 4%)",
      }}
      data-testid="screensaver"
    >
      {/* Blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(hsla(200,80%,90%,1) 1px, transparent 1px), linear-gradient(90deg, hsla(200,80%,90%,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      {/* Sweep beam */}
      <div className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-400/8 to-transparent blur-2xl sweep" />

      {/* Floating particles */}
      {[...Array(24)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-white/40"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.15, 0.85, 0.15],
          }}
          transition={{
            duration: 4 + (i % 5),
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center gap-8 text-center"
      >
        <div className="flex items-center gap-8">
          <div className="flex h-24 items-center rounded-3xl bg-white/95 px-8 shadow-[0_0_50px_hsla(26,90%,50%,0.35)]">
            <span className="font-display text-6xl font-extrabold text-[hsl(26,91%,45%)]">
              HYT
            </span>
          </div>
          <span className="font-display text-5xl text-white/60">+</span>
          <div className="flex h-24 items-center rounded-3xl bg-white/95 px-8 shadow-[0_0_50px_hsla(202,90%,50%,0.35)]">
            <span className="font-display text-6xl font-extrabold text-[hsl(202,82%,42%)]">
              SAFOP
            </span>
          </div>
        </div>

        <div className="max-w-3xl">
          <h1 className="font-display text-5xl font-semibold leading-tight text-white lg:text-6xl">
            <span className="shimmer-text">{t("screensaver.tag")}</span>
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 flex flex-col items-center gap-4"
        >
          <div className="relative flex h-16 w-16 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-[hsl(var(--hyt-orange))] pin-pulse" />
            <span className="absolute inset-0 rounded-full bg-[hsl(var(--hyt-orange))]" style={{ animationDelay: "0.6s" }} />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(var(--hyt-orange))] text-white shadow-[0_0_30px_hsla(26,90%,55%,0.75)]">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M12 3v18M3 12h18" />
              </svg>
            </span>
          </div>
          <p className="font-mono text-[13px] uppercase tracking-[0.34em] text-white/70">
            {t("screensaver.touch")}
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
