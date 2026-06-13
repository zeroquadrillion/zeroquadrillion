import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ArrowUpRight } from "lucide-react";
import { SERVICE_ITEMS } from "../data";

export default function ServicesSection() {
  const [activeIdx, setActiveIdx] = useState<number>(1); // Default active performance marketing index (02) match screenshot

  return (
    <section id="services" className="relative py-16 md:py-28 bg-[#0A0A0A] border-b border-white/10 overflow-hidden text-left">
      
      {/* Editorial backdrop image layer - extremely faint profile overlay (replicating face with red glasses behind services in Screenshot 5) */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none mix-blend-luminosity filter blur-[1px]">
        <img
          src="/src/assets/images/brutalist_metro_grid_1781195631827.jpg"
          alt="Atmospheric backdrop"
          className="w-full h-full object-cover object-center scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title based on Screenshot 5 */}
        <div className="max-w-4xl mb-16">
          <motion.p
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-10%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-mono text-[10px] sm:text-xs text-[#555] uppercase tracking-widest mb-3"
          >
            // Core capabilities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-10%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="font-serif text-2xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white leading-tight"
          >
            Services© — Built beyond execution.{" "}
            <span className="text-[#888] inline-block">
              Brand, design, technology, and performance, unified as one system.
            </span>
          </motion.h2>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-6">
          
          {/* Left Column: List of 4 Services with Expanders (Interactive) */}
          <div className="lg:col-span-8 space-y-4">
            {SERVICE_ITEMS.map((service, idx) => {
              const isActive = activeIdx === idx;
              return (
                <div
                  id={`service-card-${service.id}`}
                  key={service.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative p-6 sm:p-8 border rounded-lg transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#111111] border-white/25 shadow-lg shadow-black/40"
                      : "bg-[#111111]/30 border-white/10 hover:bg-[#111111]/60 hover:border-white/15"
                  }`}
                >
                  {/* Card Header Structure */}
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <span className="font-mono text-xs text-red-500 font-bold block">
                        {service.index}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {service.title}
                      </h3>
                    </div>
                    
                    {/* Tiny visual cursor indicator */}
                    <motion.div
                      animate={{ rotate: isActive ? 90 : 0 }}
                      className="text-neutral-400 mt-2"
                    >
                      <ChevronRight className="w-5 h-5 text-neutral-500" />
                    </motion.div>
                  </div>

                  {/* Expanded detail section matching Screenshot 5 list */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 border-t border-white/10 mt-6 space-y-4">
                          <p className="font-sans text-sm text-[#888] leading-relaxed max-w-xl whitespace-pre-line">
                            {service.description}
                          </p>
                          
                          {/* Services sub-list with responsive bullet matrix */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-4">
                            {service.subservices.map((sub, sIdx) => (
                              <div
                                key={sIdx}
                                className="flex items-center gap-2 group/item py-1"
                              >
                                <span className="w-1.5 h-1.5 bg-red-600 rounded-full shrink-0" />
                                <span className="font-mono text-[11px] sm:text-xs text-[#888] group-hover/item:text-white transition-colors">
                                  {sub}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}
          </div>

          {/* Right Column: Dynamic Quote Frame of active Service (Replicating Screenshot 5 founder callout) */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-8">
            <div className="p-8 border border-white/10 bg-[#111111] rounded-lg space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-600" />
              
              <span className="font-mono text-[10px] text-[#555] uppercase tracking-widest block">
                // System Axiom
              </span>

              <AnimatePresence mode="wait">
                {SERVICE_ITEMS[activeIdx]?.quote && (
                  <motion.div
                    key={activeIdx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-4"
                  >
                    <h4 className="font-serif text-lg sm:text-xl italic text-[#E5E5E5] leading-relaxed">
                      "{SERVICE_ITEMS[activeIdx].quote?.text}"
                    </h4>
                    
                    <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                      <span className="font-mono text-xs text-[#888]">
                        {SERVICE_ITEMS[activeIdx].quote?.author}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#555]" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Micro specifications detail */}
            <div className="px-4 font-mono text-[10px] text-[#555] space-y-2 uppercase tracking-wider text-left">
              <div>COMMISSION STATUS: ACTIVE</div>
              <div>DEPLOYMENT RELIABILITY SCORE CO-ATTRIB: 99.8%</div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
