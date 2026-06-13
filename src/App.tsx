import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Header from "./components/Header";
import FullScreenMenu from "./components/FullScreenMenu";
import HeroSection from "./components/HeroSection";
import StatementSection from "./components/StatementSection";
import ClientsSection from "./components/ClientsSection";
import ServicesSection from "./components/ServicesSection";
import WorksSection from "./components/WorksSection";
import ContactFooter from "./components/ContactFooter";
import CustomCursor from "./components/CustomCursor";
import TextPreloader from "./components/TextPreloader";
import { Info, ArrowUp, RefreshCw } from "lucide-react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white selection:bg-[#E5E5E5] selection:text-[#0A0A0A]">
      
      {/* Aesthetic Custom Cursor */}
      <CustomCursor />

      {/* Extreme Aesthetic Typographic Preloader */}
      <AnimatePresence>
        {isLoading && (
          <TextPreloader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          {/* Main Header / Navigation */}
          <Header onMenuOpen={() => setIsMenuOpen(true)} />

          {/* Full Screen Interactive Slide-out Menu */}
          <FullScreenMenu
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
            onNavigate={handleNavigate}
          />

          {/* Single Page Editorial Stacking Sections */}
          <main className="relative z-10">
            
            {/* Cinematic Slide-deck Hero */}
            <HeroSection />

            {/* Punch Philosophy Statement */}
            <StatementSection />

            {/* Selected Cases Portfolio Grid & Detail Drawers */}
            <WorksSection />

            {/* Dynamic Services expander block & John Doe quote */}
            <ServicesSection />

            {/* Global Partners and Sophie Laurent quote slider */}
            <ClientsSection />

            {/* Secure Inquiry consultation panel & Footer specs */}
            <ContactFooter />

          </main>

          {/* Aesthetic sticky side tools (Back to top / Active Coordinates indicator) */}
          <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
            
            {/* Back To Top Button */}
            <button
              id="scroll-to-top-btn"
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full border border-white/20 bg-[#111111]/70 backdrop-blur-md hover:bg-white text-neutral-300 hover:text-[#0A0A0A] flex items-center justify-center transition-all duration-300 active:scale-95 shadow-lg group outline-none"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>

          </div>

          {/* Left side fixed watermark indicator */}
          <div className="fixed bottom-6 left-6 z-40 hidden md:flex items-center gap-2 px-3 py-1.5 rounded bg-[#111111]/60 backdrop-blur-md border border-white/10 font-mono text-[9px] text-[#888] select-none uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" />
            <span>ZEROQUADRILLION® // SECURED ARCHITECTURE // 2026</span>
          </div>
        </motion.div>
      )}

    </div>
  );
}
