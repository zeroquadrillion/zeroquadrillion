import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, CornerDownRight } from "lucide-react";
import { useEffect, useState } from "react";

interface FullScreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function FullScreenMenu({ isOpen, onClose, onNavigate }: FullScreenMenuProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "America/New_York",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setTime(new Intl.DateTimeFormat("en-US", options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { title: "Works©", target: "works" },
    { title: "Services©", target: "services" },
    { title: "Clients©", target: "clients" },
    { title: "Contact©", target: "contact" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="fullscreen-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#0A0A0A]/98 backdrop-blur-md border-b border-white/10"
        >
          {/* Inner container to hold flex layout and allow clean scrolling */}
          <div className="flex flex-col justify-between min-h-full p-4 min-[360px]:p-6 md:p-12 lg:p-16">
            
            {/* Menu Header Grid */}
            <div className="grid grid-cols-3 items-center border-b border-white/10 pb-6">
              <span className="font-serif text-[9px] min-[360px]:text-[10px] min-[400px]:text-xs sm:text-base md:text-lg tracking-[0.08em] sm:tracking-[0.18em] uppercase text-white font-bold whitespace-nowrap">
                ZEROQUADRILLION®
              </span>
              <button
                id="menu-close-btn"
                onClick={onClose}
                className="mx-auto flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1 sm:py-2 border border-white/20 hover:border-white text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.2em] font-mono text-white/80 hover:text-white rounded-full bg-white/5 transition-all whitespace-nowrap"
              >
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Close
              </button>
              <div className="text-right font-mono text-[9px] sm:text-xs text-[#888] tracking-wider uppercase whitespace-nowrap">
                <span className="hidden sm:inline">NYC // </span>{time}
              </div>
            </div>

            {/* Menu Main Links */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto pt-8">
              <div className="lg:col-span-8 flex flex-col justify-center space-y-3 sm:space-y-4 md:space-y-6">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.target}
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.08, duration: 0.4 }}
                    className="group flex items-center justify-between border-b border-white/5 pb-2 ml-0"
                  >
                    <button
                      id={`menu-item-${item.target}`}
                      onClick={() => {
                        onNavigate(item.target);
                        onClose();
                      }}
                      className="font-display text-2xl min-[360px]:text-3xl sm:text-5xl md:text-7xl font-bold text-white/60 hover:text-white transition-colors duration-300 flex items-baseline gap-2 sm:gap-4 text-left"
                    >
                      <span className="font-mono text-[10px] sm:text-sm text-[#555] group-hover:text-[#888] transition-colors">
                        (0{index + 1})
                      </span>
                      {item.title}
                    </button>
                    <ArrowRight className="w-5 h-5 sm:w-8 sm:h-8 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 text-white transition-all duration-300" />
                  </motion.div>
                ))}
              </div>

              {/* Editorial Manifesto Column */}
              <div className="lg:col-span-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-12 text-left">
                <div className="space-y-4 sm:space-y-6">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#555] uppercase">
                    // Core Holding Matrix
                  </p>
                  <h3 className="font-serif text-lg min-[360px]:text-xl sm:text-2xl italic text-[#E5E5E5] leading-relaxed font-light">
                    "Systemic intelligence governs future digital architecture. We coordinate software structures, compute infrastructure, and media platforms to scale influence across global cultural landscapes."
                  </h3>
                </div>

                <div className="mt-8 space-y-3 font-mono text-xs text-[#888]">
                  <div className="flex items-center gap-1.5">
                    <CornerDownRight className="w-3.5 h-3.5 text-[#555]" />
                    <span>Based in New York & Tokyo</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CornerDownRight className="w-3.5 h-3.5 text-[#555]" />
                    <span>Available for custom digital commission</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CornerDownRight className="w-3.5 h-3.5 text-[#555]" />
                    <span>holdings@zeroquadrillion.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Footer */}
            <div className="border-t border-white/10 pt-6 mt-8 sm:mt-0 flex flex-col sm:flex-row justify-between items-start sm:items-center text-[10px] font-mono text-[#555] tracking-widest uppercase gap-2 sm:gap-4 col-span-3">
              <span>© 2026 ZEROQUADRILLION® HOLDINGS INC.</span>
              <span>FUTURE INTERNET SYSTEMS GROUP</span>
              <span className="hidden sm:inline">v2.4.0 // ARCHITECTURE SECURED</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
