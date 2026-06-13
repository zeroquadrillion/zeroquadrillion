import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { ArrowDown } from "lucide-react";

/**
 * An extremely unique, modern, and high-end Editorial Hero.
 * - ZEROQUADRILLION sits proudly on a single, stunning monolithic line.
 * - Features an organic "color inversion portal lens" that magnetically follows the mouse.
 * - Constructed using solid white values coupled with `mix-blend-mode: difference` so
 *   whatever is underneath the cursor is perfectly and beautifully inverted inside the sphere.
 * - Perfectly balanced editorial negative space, premium typography, and majestic presence.
 */
export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Magnetic spring values for the floating parallax lens
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 25, mass: 0.5 };
  const portalX = useSpring(mouseX, springConfig);
  const portalY = useSpring(mouseY, springConfig);

  // Keep track of hover state for soft scaling animations (default to true on desktop)
  const [isHovered, setIsHovered] = useState(true);

  useEffect(() => {
    // Set initial centered coordinates on mount
    if (typeof window !== "undefined") {
      const setCenter = () => {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2.2;
        mouseX.set(centerX);
        mouseY.set(centerY);
      };

      setCenter();

      // Recalculate on window resize to keep it perfectly centered
      window.addEventListener("resize", setCenter);

      const handleWindowMouseMove = (e: MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        
        // Set coordinates relative to container
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      };

      window.addEventListener("mousemove", handleWindowMouseMove);
      return () => {
        window.removeEventListener("resize", setCenter);
        window.removeEventListener("mousemove", handleWindowMouseMove);
      };
    }
  }, [mouseX, mouseY]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#0A0A0A] flex flex-col justify-between pt-32 pb-14 px-6 md:px-12 select-none overflow-hidden"
    >
      {/* Background Architectural Grid Lines - ultra faint layout guides */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <line x1="20%" y1="0" x2="20%" y2="100%" stroke="white" strokeWidth="0.5" />
          <line x1="80%" y1="0" x2="80%" y2="100%" stroke="white" strokeWidth="0.5" />
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Top minimalistic metadata row */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex justify-between items-center text-[9px] font-mono tracking-[0.3em] text-[#555] uppercase">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#444] rounded-full" />
          <span>ZEROQUADRILLION // GLOBAL SYSTEMS</span>
        </div>
        <span>2026</span>
      </div>

      {/* Main Centerpiece Typography and Editorial Structure */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex-grow flex flex-col justify-center my-auto">
        <div className="w-full text-center space-y-12">
          
          <div className="space-y-4">
            {/* Extremely pristine single-line brand name */}
            <div className="overflow-hidden py-4 -my-4">
              <motion.h1
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans text-[clamp(1.75rem,8.3vw,106px)] font-black tracking-[-0.035em] text-white leading-none uppercase select-none inline-block whitespace-nowrap"
              >
                ZEROQUADRILLION
              </motion.h1>
            </div>

            {/* Asymmetrical elegant subtext layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 text-left max-w-5xl mx-auto">
              <div className="md:col-span-4">
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="font-mono text-[9px] text-[#555] uppercase tracking-[0.25em]"
                >
                  // CORE OPERATIONS
                </motion.p>
              </div>
              
              <div className="md:col-span-8 space-y-6">
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                  className="font-serif text-lg sm:text-xl md:text-2xl text-[#888] font-light italic leading-relaxed"
                >
                  We build sovereign software products and scalable digital media systems designed to endure.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.4 }}
                  className="font-sans text-xs text-[#555] leading-relaxed max-w-lg font-light"
                >
                  A private collection of design-forward web applications, technology holdings, and contemporary culture networks.
                </motion.p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* 
        Solid Inversion Lens (Spheroid Portal)
        - Uses bg-white coupled with mix-blend-difference to beautifully
          invert text colors and background coordinates directly inside the sphere.
        - Pointer elements are disabled so normal interactions below it remain fully functional.
      */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute pointer-events-none z-30 hidden md:block mix-blend-difference bg-white rounded-full"
            style={{
              x: portalX,
              y: portalY,
              left: "-110px",
              top: "-110px",
              width: "220px",
              height: "220px",
            }}
          />
        )}
      </AnimatePresence>

      {/* Bottom control / footer indicators */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center border-t border-white/5 pt-6 text-[9px] font-mono tracking-[0.2em] text-[#555] uppercase gap-4">
        
        <div className="flex items-center gap-6">
          <span>© ZEROQUADRILLION SYSTEMS CLUSTER</span>
          <span className="text-[#333] hidden sm:inline">|</span>
          <button
            onClick={() => handleNavigate("works")}
            className="text-[#888] hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
          >
            DISCOVER SELECTED ENGAGEMENTS <ArrowDown className="w-3 h-3 text-red-500 animate-bounce" />
          </button>
        </div>

        <div className="text-right">
          <span>STABILITY RATE: 100% // COLOR INVERSION LENS ACTIVE</span>
        </div>

      </div>
    </section>
  );
}
