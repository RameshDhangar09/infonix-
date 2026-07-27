import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { COUNTRIES, PRODUCTS } from "@/data/kioskData";
import { useKiosk } from "@/context/KioskContext";
import { MapPin, ArrowUpRight } from "lucide-react";

export default function ProjectsScreen() {
  const { t, setActiveProject, projectFilter, setProjectFilter } = useKiosk();
  const [f, setF] = useState(projectFilter || "all");

  const allProjects = useMemo(() => {
    const flat = [];
    COUNTRIES.forEach((c) =>
      c.projects.forEach((p) =>
        flat.push({ ...p, countryName: c.name, countryCode: c.code })
      )
    );
    return flat;
  }, []);

  const filtered = f === "all" ? allProjects : allProjects.filter((p) => p.brand === f);
  const set = (v) => { setF(v); setProjectFilter(v); };

  return (
    <div className="mx-auto max-w-[1600px]" data-testid="projects-screen">
      <span className="chip mb-3">{t("projects.eyebrow")}</span>
      <h2 className="mb-6 font-display text-4xl font-semibold text-white lg:text-5xl">
        {t("projects.title")}
      </h2>

      <div className="mb-6 flex flex-wrap gap-2">
        <TabBtn active={f === "all"} onClick={() => set("all")}>
          {t("projects.all")} · {allProjects.length}
        </TabBtn>
        <TabBtn active={f === "hyt"} onClick={() => set("hyt")}>
          {t("projects.hyt")} · {allProjects.filter((p) => p.brand === "hyt").length}
        </TabBtn>
        <TabBtn active={f === "safop"} onClick={() => set("safop")}>
          {t("projects.safop")} · {allProjects.filter((p) => p.brand === "safop").length}
        </TabBtn>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p, i) => {
          const product = PRODUCTS.find((x) => x.id === p.product);
          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: (i % 12) * 0.03 }}
              className="glass group cursor-pointer overflow-hidden rounded-3xl transition-transform hover:-translate-y-1"
              onClick={() => setActiveProject(p)}
              data-testid={`project-card-${p.id}`}
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={product?.image || "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=800&q=80"}
                  alt={p.client}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--bg-deep))] via-transparent to-transparent" />
                <span className={`chip absolute left-3 top-3 ${
                  p.brand === "hyt"
                    ? "border-[hsl(var(--hyt-orange))]/40 text-[hsl(var(--hyt-orange-hi))]"
                    : "border-[hsl(var(--safop-blue))]/40 text-[hsl(var(--safop-blue-hi))]"
                }`}>
                  {p.brand === "hyt" ? "HYT" : "SAFOP"}
                </span>
                <span className="absolute right-3 top-3 chip">
                  <MapPin size={11} /> {p.countryName}
                </span>
              </div>
              <div className="p-4">
                <h4 className="font-display text-lg font-semibold text-white">{p.client}</h4>
                <p className="mt-1 text-xs text-[hsl(var(--ink-dim))]">
                  {p.city} · {t("projects.completed")} {p.year}
                </p>
                <p className="mt-3 line-clamp-2 text-sm text-[hsl(var(--ink-mute))]">{p.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[hsl(var(--ink-dim))]">
                    {product?.name}
                  </span>
                  <ArrowUpRight size={14} className="text-[hsl(var(--hyt-orange-hi))] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

const TabBtn = ({ active, children, onClick }) => (
  <button
    onClick={onClick}
    className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
      active
        ? "bg-[hsl(var(--hyt-orange))] text-white shadow-[0_8px_24px_-8px_hsla(26,90%,55%,0.7)]"
        : "border border-white/10 bg-white/[0.03] text-white/75 hover:bg-white/[0.08]"
    }`}
  >
    {children}
  </button>
);
