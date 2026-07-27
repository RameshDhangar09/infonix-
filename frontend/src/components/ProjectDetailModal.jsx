import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Calendar, Building, Package, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { useKiosk } from "@/context/KioskContext";
import { PRODUCTS, projectGallery } from "@/data/kioskData";

export default function ProjectDetailModal() {
  const { activeProject, setActiveProject, t, setActiveProduct } = useKiosk();
  const [imgIdx, setImgIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  React.useEffect(() => { setImgIdx(0); }, [activeProject?.id]);

  if (!activeProject) return null;
  const product = PRODUCTS.find((x) => x.id === activeProject.product);
  const gallery = projectGallery(activeProject, product?.image);

  const next = () => setImgIdx((i) => (i + 1) % gallery.length);
  const prev = () => setImgIdx((i) => (i - 1 + gallery.length) % gallery.length);

  return (
    <AnimatePresence>
      {activeProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[55] flex items-center justify-center bg-black/75 backdrop-blur-md p-6"
          onClick={() => setActiveProject(null)}
          data-testid="project-modal"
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
              <img src={product?.image} alt={activeProject.client} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--bg-deep))] via-[hsl(var(--bg-deep))]/40 to-transparent" />
              <button
                onClick={() => setActiveProject(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                data-testid="close-project-modal"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className={`chip mb-2 ${activeProject.brand === "hyt" ? "text-[hsl(var(--hyt-orange-hi))]" : "text-[hsl(var(--safop-blue-hi))]"}`}>
                  {activeProject.brand === "hyt" ? "HYT" : "SAFOP"}
                </span>
                <h3 className="font-display text-3xl font-semibold text-white">{activeProject.client}</h3>
              </div>
            </div>
            <div className="max-h-[calc(88vh-16rem)] overflow-y-auto thin-scroll p-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <InfoRow icon={MapPin} label={t("projects.country")} value={`${activeProject.city}, ${activeProject.countryName}`} />
                <InfoRow icon={Calendar} label={t("projects.year")} value={activeProject.year} />
                <InfoRow icon={Building} label={t("projects.client")} value={activeProject.client} />
                <InfoRow icon={Package} label={t("projects.product")} value={product?.name} />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[hsl(var(--ink-mute))] lg:text-base">
                {activeProject.description}
              </p>

              {/* ===== Project image carousel ===== */}
              <div className="mt-8" data-testid="project-gallery">
                <div className="mb-3 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.24em] text-[hsl(var(--ink-dim))]">
                  <ImageIcon size={12} /> {t("projects.gallery")}
                  <span className="ml-1 text-white/40">· {imgIdx + 1}/{gallery.length}</span>
                </div>

                <div className="relative overflow-hidden rounded-2xl bg-black/40">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={gallery[imgIdx]}
                      src={gallery[imgIdx]}
                      alt={`${activeProject.client} — ${imgIdx + 1}`}
                      className="h-[380px] w-full cursor-zoom-in object-cover"
                      onClick={() => setLightbox(true)}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.35 }}
                    />
                  </AnimatePresence>

                  <button
                    onClick={prev}
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition-transform hover:scale-110"
                    data-testid="gallery-prev"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={next}
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition-transform hover:scale-110"
                    data-testid="gallery-next"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>

                <div className="mt-3 flex gap-2 overflow-x-auto thin-scroll">
                  {gallery.map((g, i) => (
                    <button
                      key={g + i}
                      onClick={() => setImgIdx(i)}
                      className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg transition-all ${
                        i === imgIdx ? "ring-2 ring-[hsl(var(--hyt-orange))] scale-105" : "opacity-60 hover:opacity-100"
                      }`}
                      data-testid={`gallery-thumb-${i}`}
                    >
                      <img src={g} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {product && (
                <button
                  onClick={() => { setActiveProject(null); setActiveProduct(product); }}
                  className="btn-neon mt-6 inline-flex items-center gap-2 rounded-full bg-[hsl(var(--hyt-orange))] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  View product · {product.name}
                </button>
              )}
            </div>
          </motion.div>

          {/* Lightbox */}
          <AnimatePresence>
            {lightbox && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-6"
                onClick={() => setLightbox(false)}
                data-testid="gallery-lightbox"
              >
                <button
                  className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white"
                  onClick={() => setLightbox(false)}
                >
                  <X size={18} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); prev(); }}
                  className="absolute left-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white"
                >
                  <ChevronLeft size={22} />
                </button>
                <img src={gallery[imgIdx]} alt="" className="max-h-[85vh] max-w-[85vw] rounded-2xl object-contain" onClick={(e) => e.stopPropagation()} />
                <button
                  onClick={(e) => { e.stopPropagation(); next(); }}
                  className="absolute right-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white"
                >
                  <ChevronRight size={22} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="glass rounded-2xl p-4">
    <div className="mb-1 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[hsl(var(--ink-dim))]">
      <Icon size={12} /> {label}
    </div>
    <div className="text-base font-semibold text-white">{value}</div>
  </div>
);
