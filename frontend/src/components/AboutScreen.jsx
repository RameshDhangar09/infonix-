import React from "react";
import { motion } from "framer-motion";
import { useKiosk } from "@/context/KioskContext";
import { COMPANY, TIMELINE, STATS, CERTIFICATIONS, CAPABILITIES } from "@/data/kioskData";
import * as Icons from "lucide-react";

const ScreenTitle = ({ eyebrow, title, sub }) => (
  <div className="mb-8">
    <span className="chip mb-3">{eyebrow}</span>
    <h2 className="font-display text-4xl font-semibold leading-tight text-white lg:text-5xl">
      {title}
    </h2>
    {sub && <p className="mt-3 max-w-3xl text-sm text-[hsl(var(--ink-mute))] lg:text-base">{sub}</p>}
  </div>
);

export default function AboutScreen() {
  const { t } = useKiosk();

  return (
    <div className="mx-auto max-w-[1600px]" data-testid="about-screen">
      <ScreenTitle eyebrow={t("about.eyebrow")} title={t("about.title")} sub={t("about.sub")} />

      {/* Company overview cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CompanyCard
          brand="hyt"
          name={COMPANY.hyt.name}
          city={COMPANY.hyt.city}
          established={COMPANY.hyt.established}
          bullets={[
            "45+ years of railway engineering",
            "India's leading wheel & axle solution provider",
            "1100+ machines commissioned worldwide",
            "Turnkey overhaul workshops delivered",
          ]}
        />
        <CompanyCard
          brand="safop"
          name={COMPANY.safop.name}
          city={COMPANY.safop.city}
          established={COMPANY.safop.established}
          bullets={[
            "100+ years of European engineering",
            "Pioneer of CNC wheelset lathes in Europe",
            "1,430+ machines installed globally",
            "Industry-4.0 ready digital workshops",
          ]}
        />
      </div>

      {/* Capabilities grid */}
      <div className="mt-14">
        <div className="mb-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="chip">{t("about.engineering")}</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((c, i) => {
            const Icon = Icons[c.icon] || Icons.Sparkles;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="glass rounded-2xl p-5"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[hsl(var(--hyt-orange))]/15 text-[hsl(var(--hyt-orange-hi))]">
                  <Icon size={20} />
                </div>
                <h4 className="mb-1 font-display text-lg font-semibold text-white">{c.title}</h4>
                <p className="text-sm text-[hsl(var(--ink-mute))]">{c.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Timeline */}
      <div className="mt-14">
        <div className="mb-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="chip">{t("about.timeline")}</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>
        <div className="relative overflow-x-auto thin-scroll">
          <div className="absolute left-0 right-0 top-8 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          <div className="flex min-w-max gap-6 pt-3">
            {TIMELINE.map((tp, i) => (
              <motion.div
                key={tp.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="relative w-[240px] shrink-0"
              >
                <div className="relative mx-auto mb-3 flex h-4 w-4 items-center justify-center">
                  <span
                    className={`absolute h-4 w-4 rounded-full ${
                      tp.brand === "hyt" ? "bg-[hsl(var(--hyt-orange))]" : "bg-[hsl(var(--safop-blue))]"
                    } opacity-30 pin-pulse`}
                  />
                  <span
                    className={`h-3 w-3 rounded-full ring-2 ring-[hsl(var(--bg-deep))] ${
                      tp.brand === "hyt" ? "bg-[hsl(var(--hyt-orange))]" : "bg-[hsl(var(--safop-blue))]"
                    }`}
                  />
                </div>
                <div className="glass rounded-2xl p-4">
                  <div className={`font-display text-2xl font-semibold ${
                    tp.brand === "hyt" ? "text-[hsl(var(--hyt-orange-hi))]" : "text-[hsl(var(--safop-blue-hi))]"
                  }`}>
                    {tp.year}
                  </div>
                  <h5 className="mt-1 text-sm font-semibold text-white">{tp.title}</h5>
                  <p className="mt-1 text-xs leading-relaxed text-[hsl(var(--ink-mute))]">{tp.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Global reach + certifications */}
      <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6">
          <span className="chip mb-3">{t("about.reach")}</span>
          <div className="grid grid-cols-3 gap-4">
            <StatBlock big={STATS.machines} label={t("home.countMachines")} />
            <StatBlock big={STATS.countries} label={t("home.countCountries")} />
            <StatBlock big={STATS.clients} label="Global Clients" />
          </div>
        </div>
        <div className="glass rounded-3xl p-6">
          <span className="chip mb-3">{t("about.certifications")}</span>
          <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {CERTIFICATIONS.map((c) => (
              <li key={c} className="flex items-start gap-2 text-sm text-[hsl(var(--ink-mute))]">
                <Icons.BadgeCheck size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const StatBlock = ({ big, label }) => (
  <div>
    <div className="font-display text-3xl font-semibold text-white">{big}</div>
    <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.2em] text-[hsl(var(--ink-dim))]">{label}</div>
  </div>
);

const CompanyCard = ({ brand, name, city, established, bullets }) => {
  const orange = brand === "hyt";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass relative overflow-hidden rounded-3xl p-6"
    >
      <div
        className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-30 blur-3xl"
        style={{ background: orange ? "hsl(var(--hyt-orange))" : "hsl(var(--safop-blue))" }}
      />
      <div className="mb-4 flex items-center gap-3">
        <div className={`flex h-10 items-center rounded-lg bg-white/95 px-3 font-display text-lg font-extrabold ${orange ? "text-[hsl(26,91%,45%)]" : "text-[hsl(202,82%,42%)]"}`}>
          {orange ? "HYT" : "SAFOP"}
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-white">{name}</h3>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[hsl(var(--ink-dim))]">
            Est. {established} · {city}
          </p>
        </div>
      </div>
      <ul className="space-y-2">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-sm text-[hsl(var(--ink-mute))]">
            <Icons.ChevronRight size={16} className={`mt-0.5 shrink-0 ${orange ? "text-[hsl(var(--hyt-orange-hi))]" : "text-[hsl(var(--safop-blue-hi))]"}`} />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};
