import { useEffect, useState } from "react";
import { motion } from "motion/react";

export default function StatementSection() {
  const [caretVisible, setCaretVisible] = useState(true);

  // Blinking caret block animation
  useEffect(() => {
    const timer = setInterval(() => {
      setCaretVisible((prev) => !prev);
    }, 550);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="statement" className="relative py-16 md:py-28 bg-[#0A0A0A] border-y border-white/10 overflow-hidden flex items-center justify-center">
      


      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col text-left space-y-4">
          
          {/* Section Indicator */}
          <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs text-[#555] uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
            <span>// Core philosophy matrix</span>
          </div>

          {/* Epic Statement Typographic Replicator */}
          <div className="font-display font-bold text-3xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.95] text-white uppercase break-words select-none max-w-5xl">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="hover:text-neutral-200 transition-colors"
            >
              WE DEPLOY
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="hover:text-neutral-200 transition-colors"
            >
              SOFTWARE CORES,
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hover:text-neutral-200 transition-colors"
            >
              AI INFRASTRUCTURE,
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hover:text-neutral-200 transition-colors"
            >
              AND DIGITAL MEDIA
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-white flex items-center flex-wrap gap-x-4"
            >
              <span>AT GLOBAL SCALE</span>
              <span
                className={`inline-block ml-1 w-[18px] sm:w-[30px] md:w-[45px] lg:w-[50px] h-[6px] sm:h-[10px] md:h-[12px] bg-red-600 transition-opacity duration-100 ${
                  caretVisible ? "opacity-100" : "opacity-0"
                }`}
                style={{ transform: "translateY(2px)" }}
              />
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-12 border-t border-white/10 mt-12 text-left">
            <div className="md:col-span-5">
              <p className="font-mono text-xs text-[#555] uppercase tracking-widest">// Operation Model</p>
              <p className="font-sans text-sm text-[#888] mt-2 max-w-sm">
                We coordinate complex digital entities under a unified, highly intelligent system structure. Software drives efficiency; media scales cultural resonance.
              </p>
            </div>
            <div className="md:col-span-7 flex flex-wrap gap-x-8 gap-y-4 font-mono text-xs text-[#555] justify-start md:justify-end items-end">
              <span>EST. 2026</span>
              <span>•</span>
              <span>SOFTWARE SYSTEMS</span>
              <span>•</span>
              <span>MEDIA NETWORKS</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
