import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useKiosk } from "@/context/KioskContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Screensaver from "@/components/Screensaver";
import HomeScreen from "@/components/HomeScreen";
import AboutScreen from "@/components/AboutScreen";
import ProductsScreen from "@/components/ProductsScreen";
import ProjectsScreen from "@/components/ProjectsScreen";
import VideosScreen from "@/components/VideosScreen";
import CatalogueScreen from "@/components/CatalogueScreen";
import ContactScreen from "@/components/ContactScreen";
import CountryProjectsModal from "@/components/CountryProjectsModal";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import ProductDetailModal from "@/components/ProductDetailModal";

const screens = {
  home: HomeScreen,
  about: AboutScreen,
  products: ProductsScreen,
  projects: ProjectsScreen,
  videos: VideosScreen,
  catalogue: CatalogueScreen,
  contact: ContactScreen,
};

export default function KioskShell() {
  const { screen, showScreensaver, setShowScreensaver } = useKiosk();

  // Idle -> screensaver after 120s of inactivity
  useEffect(() => {
    let timer;
    const reset = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setShowScreensaver(true), 120000);
    };
    const events = ["mousemove", "touchstart", "keydown", "click"];
    events.forEach((e) => window.addEventListener(e, reset));
    reset();
    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, reset));
    };
  }, [setShowScreensaver]);

  const Current = screens[screen] || HomeScreen;

  return (
    <div className="relative h-screen w-screen overflow-hidden" data-testid="kiosk-shell">
      {/* Ambient aurora */}
      <div
        className="aurora-a"
        style={{ top: "-8%", left: "-6%", width: "45vw", height: "45vw", background: "radial-gradient(circle, hsla(202, 90%, 55%, 0.35), transparent 70%)" }}
      />
      <div
        className="aurora-b"
        style={{ bottom: "-12%", right: "-8%", width: "50vw", height: "50vw", background: "radial-gradient(circle, hsla(26, 90%, 55%, 0.28), transparent 70%)", animationDelay: "6s" }}
      />

      <div className="relative z-10 flex h-full flex-col">
        <Header />
        <main className="relative flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 overflow-y-auto thin-scroll px-8 pt-6 pb-32 lg:px-12"
              data-testid={`screen-${screen}`}
            >
              <Current />
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
      </div>

      <CountryProjectsModal />
      <ProjectDetailModal />
      <ProductDetailModal />

      <AnimatePresence>
        {showScreensaver && <Screensaver key="ss" />}
      </AnimatePresence>
    </div>
  );
}
