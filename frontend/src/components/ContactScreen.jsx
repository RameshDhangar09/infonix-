import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { motion } from "framer-motion";
import { Globe, Mail, Phone, MapPin, Smartphone, MessageSquare, FileText, User2, Star } from "lucide-react";
import { useKiosk } from "@/context/KioskContext";
import { COMPANY, QR_TARGETS } from "@/data/kioskData";

const ICONS = {
  website: Globe,
  catalogue: FileText,
  vcard: User2,
  feedback: Star,
  enquiry: MessageSquare,
};

const ORDER = ["website", "catalogue", "vcard", "feedback"];

export default function ContactScreen() {
  const { t } = useKiosk();
  return (
    <div className="mx-auto max-w-[1600px]" data-testid="contact-screen">
      <span className="chip mb-3">{t("contact.eyebrow")}</span>
      <h2 className="mb-2 font-display text-4xl font-semibold text-white lg:text-5xl">{t("contact.title")}</h2>
      <p className="mb-8 max-w-2xl text-sm text-[hsl(var(--ink-mute))] lg:text-base">{t("contact.sub")}</p>

      {/* QR grid */}
      <div className="mb-10">
        <div className="mb-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="chip">{t("contact.qrTitle")}</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {ORDER.map((key, i) => {
            const Icon = ICONS[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="glass group relative overflow-hidden rounded-3xl p-5 text-center"
                data-testid={`qr-card-${key}`}
              >
                <div className="mb-3 flex items-center justify-center gap-2">
                  <Icon size={16} className="text-[hsl(var(--hyt-orange-hi))]" />
                  <h4 className="font-display text-sm font-semibold text-white">{t(`contact.qrs.${key}.title`)}</h4>
                </div>
                <p className="mb-4 text-xs text-[hsl(var(--ink-mute))]">{t(`contact.qrs.${key}.sub`)}</p>
                <div className="relative mx-auto w-fit rounded-xl bg-white p-3 shadow-[0_0_40px_hsla(26,90%,55%,0.22)] transition-transform group-hover:scale-[1.03]">
                  <QRCodeSVG value={QR_TARGETS[key]} size={148} bgColor="#ffffff" fgColor="#0A1428" level="M" />
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-[hsl(var(--hyt-orange))]/40" />
                </div>
                <div className="pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full opacity-30 blur-3xl bg-[hsl(var(--hyt-orange))]" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Mobile enquiry callout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass mb-10 grid grid-cols-1 items-center gap-6 rounded-3xl p-6 lg:grid-cols-[1fr_auto] lg:p-8"
        data-testid="mobile-enquiry"
      >
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[hsl(var(--safop-blue))]/15 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[hsl(var(--safop-blue-hi))]">
            <Smartphone size={12} /> Mobile Enquiry
          </div>
          <h3 className="font-display text-3xl font-semibold text-white lg:text-4xl">{t("contact.leadTitle")}</h3>
          <p className="mt-2 max-w-xl text-sm text-[hsl(var(--ink-mute))] lg:text-base">{t("contact.leadSub")}</p>
        </div>
        <div className="flex items-center gap-4">
          <motion.div animate={{ x: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="hidden lg:block">
            <svg viewBox="0 0 24 24" width="42" height="42" fill="none" stroke="currentColor" strokeWidth="2" className="text-[hsl(var(--hyt-orange-hi))]">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
          <div className="relative rounded-2xl bg-white p-3 shadow-[0_0_60px_hsla(202,90%,55%,0.3)]">
            <QRCodeSVG value={QR_TARGETS.enquiry} size={180} bgColor="#ffffff" fgColor="#0A1428" level="H" />
          </div>
        </div>
      </motion.div>

      {/* Company cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CompanyCard brand="hyt" data={COMPANY.hyt} />
        <CompanyCard brand="safop" data={COMPANY.safop} />
      </div>
    </div>
  );
}

const CompanyCard = ({ brand, data }) => {
  const orange = brand === "hyt";
  return (
    <div className="glass relative overflow-hidden rounded-3xl p-6">
      <div
        className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-30 blur-3xl"
        style={{ background: orange ? "hsl(var(--hyt-orange))" : "hsl(var(--safop-blue))" }}
      />
      <div className="mb-4 flex items-center gap-3">
        <div className={`flex h-10 items-center rounded-lg bg-white/95 px-3 font-display text-lg font-extrabold ${orange ? "text-[hsl(26,91%,45%)]" : "text-[hsl(202,82%,42%)]"}`}>
          {orange ? "HYT" : "SAFOP"}
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-white">{data.name}</h3>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[hsl(var(--ink-dim))]">Est. {data.established}</p>
        </div>
      </div>
      <ul className="space-y-2 text-sm text-[hsl(var(--ink-mute))]">
        <li className="flex items-center gap-2"><MapPin size={14} className="text-white/50" /> {data.address}</li>
        <li className="flex items-center gap-2"><Globe size={14} className="text-white/50" /> {data.website}</li>
        <li className="flex items-center gap-2"><Mail size={14} className="text-white/50" /> {data.email}</li>
        <li className="flex items-center gap-2"><Phone size={14} className="text-white/50" /> {data.phone}</li>
      </ul>
    </div>
  );
};
