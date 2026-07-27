import React, { useState } from "react";
import { motion } from "framer-motion";
import { PRODUCTS, CATEGORIES } from "@/data/kioskData";
import { useKiosk } from "@/context/KioskContext";
import { ArrowUpRight } from "lucide-react";

export default function ProductsScreen() {
  const { t, setActiveProduct, productCategory, setProductCategory } = useKiosk();
  const [cat, setCat] = useState(productCategory || "all");

  const filtered = cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);

  const setC = (c) => { setCat(c); setProductCategory(c); };

  return (
    <div className="mx-auto max-w-[1600px]" data-testid="products-screen">
      <span className="chip mb-3">{t("products.eyebrow")}</span>
      <h2 className="mb-6 font-display text-4xl font-semibold text-white lg:text-5xl">
        {t("products.title")}
      </h2>

      {/* Category tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        <TabBtn active={cat === "all"} onClick={() => setC("all")}>
          {t("products.allCategories")}
        </TabBtn>
        {CATEGORIES.map((c) => (
          <TabBtn key={c.id} active={cat === c.id} onClick={() => setC(c.id)}>
            {c.name}
          </TabBtn>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            className="glass group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl transition-transform hover:-translate-y-1"
            onClick={() => setActiveProduct(p)}
            data-testid={`product-card-${p.id}`}
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={p.image}
                alt={p.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--bg-deep))] via-transparent to-transparent" />
              <span
                className={`absolute left-3 top-3 chip ${
                  p.brand === "hyt"
                    ? "border-[hsl(var(--hyt-orange))]/40 text-[hsl(var(--hyt-orange-hi))]"
                    : "border-[hsl(var(--safop-blue))]/40 text-[hsl(var(--safop-blue-hi))]"
                }`}
              >
                {p.brand === "hyt" ? "HYT" : "SAFOP"}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-1 flex-1 text-sm text-[hsl(var(--ink-mute))]">{p.tagline}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[hsl(var(--ink-dim))]">
                  {CATEGORIES.find((c) => c.id === p.category)?.name}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[hsl(var(--hyt-orange-hi))] transition-all group-hover:gap-2">
                  {t("products.viewDetails")}
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </div>
          </motion.div>
        ))}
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
