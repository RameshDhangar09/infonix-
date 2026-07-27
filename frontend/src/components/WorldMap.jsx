import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ComposableMap, Geographies, Geography, ZoomableGroup, Marker } from "react-simple-maps";
import { COUNTRIES } from "@/data/kioskData";
import { useKiosk } from "@/context/KioskContext";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function WorldMap() {
  const { setActiveCountry, t } = useKiosk();
  const [hovered, setHovered] = useState(null);
  const [pos, setPos] = useState({ coordinates: [10, 20], zoom: 1 });

  const pins = useMemo(() => COUNTRIES, []);

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-3xl"
      style={{
        background:
          "radial-gradient(1000px 700px at 30% 40%, hsla(202, 85%, 22%, 0.45), transparent 60%), linear-gradient(180deg, hsla(217, 60%, 8%, 1), hsla(217, 55%, 5%, 1))",
      }}
      data-testid="world-map"
    >
      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(hsla(200,80%,90%,1) 1px, transparent 1px), linear-gradient(90deg, hsla(200,80%,90%,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Floating particles */}
      {[...Array(18)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-cyan-300/40"
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 90 + 5}%` }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.15 }}
        />
      ))}

      <ComposableMap
        projection="geoEqualEarth"
        projectionConfig={{ scale: 180 }}
        style={{ width: "100%", height: "100%" }}
      >
        <ZoomableGroup
          zoom={pos.zoom}
          center={pos.coordinates}
          minZoom={1}
          maxZoom={5}
          onMoveEnd={(p) => setPos(p)}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="hsla(210, 40%, 22%, 0.65)"
                  stroke="hsla(200, 90%, 65%, 0.28)"
                  strokeWidth={0.35}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "hsla(202, 60%, 28%, 0.85)", outline: "none" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {pins.map((c) => {
            const brand = c.projects[0]?.brand || "hyt";
            const orange = brand === "hyt";
            const color = orange ? "#F58220" : "#2FA9E8";
            const glow = orange ? "hsla(26,100%,60%,0.85)" : "hsla(202,100%,65%,0.85)";
            return (
              <Marker
                key={c.code}
                coordinates={[c.lng, c.lat]}
                onClick={() => setActiveCountry(c)}
                onMouseEnter={() => setHovered(c.code)}
                onMouseLeave={() => setHovered(null)}
                data-testid={`pin-${c.code}`}
                style={{ cursor: "pointer" }}
              >
                <g>
                  {/* Outer pulse rings */}
                  <circle r={9} fill={color} opacity={0.35}>
                    <animate attributeName="r" values="6;16;6" dur="2.2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.55;0;0.55" dur="2.2s" repeatCount="indefinite" />
                  </circle>
                  <circle r={5} fill={color} opacity={0.9} filter={`drop-shadow(0 0 4px ${glow})`} />
                  <circle r={2} fill="#ffffff" />
                </g>
                {hovered === c.code && (
                  <foreignObject x={-70} y={-52} width={140} height={40} style={{ overflow: "visible" }}>
                    <div className="tooltip-arrow relative mx-auto w-fit rounded-lg border border-white/10 bg-[hsl(217,55%,10%)]/95 px-3 py-1.5 text-center text-[11px] font-semibold text-white shadow-lg">
                      {c.name}
                      <div className="text-[9px] font-mono uppercase tracking-wider text-white/50">
                        {c.projects.length} project{c.projects.length > 1 ? "s" : ""}
                      </div>
                    </div>
                  </foreignObject>
                )}
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* Zoom controls */}
      <div className="absolute right-4 top-4 flex flex-col gap-2" data-testid="map-controls">
        <button
          onClick={() => setPos((p) => ({ ...p, zoom: Math.min(p.zoom * 1.5, 5) }))}
          className="glass flex h-11 w-11 items-center justify-center rounded-xl text-white transition-transform hover:scale-110"
          data-testid="map-zoom-in"
        >
          +
        </button>
        <button
          onClick={() => setPos((p) => ({ ...p, zoom: Math.max(p.zoom / 1.5, 1) }))}
          className="glass flex h-11 w-11 items-center justify-center rounded-xl text-white transition-transform hover:scale-110"
          data-testid="map-zoom-out"
        >
          −
        </button>
        <button
          onClick={() => setPos({ coordinates: [10, 20], zoom: 1 })}
          className="glass flex h-11 w-11 items-center justify-center rounded-xl text-xs font-semibold text-white transition-transform hover:scale-110"
          data-testid="map-reset"
        >
          ⟲
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 flex items-center gap-4 rounded-full glass px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-white/75">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[hsl(var(--hyt-orange))] shadow-[0_0_8px_hsla(26,90%,60%,0.7)]" />
          HYT
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[hsl(var(--safop-blue))] shadow-[0_0_8px_hsla(202,90%,60%,0.7)]" />
          SAFOP
        </span>
      </div>

      {/* Bottom hint */}
      <div className="pointer-events-none absolute bottom-4 right-4 text-[11px] font-mono uppercase tracking-[0.18em] text-white/45">
        {t("home.pinHint")}
      </div>
    </div>
  );
}
