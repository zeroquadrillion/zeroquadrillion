import { motion } from "motion/react";
import { CLIENT_LOGOS } from "../data";

export default function ClientsSection() {
  return (
    <section id="clients" className="relative py-16 md:py-24 bg-[#0A0A0A] border-b border-white/10 text-left">
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Heading based on Screenshot 3 */}
        <div className="max-w-4xl mb-16">
          <motion.p
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-10%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-mono text-[10px] sm:text-xs text-[#555] uppercase tracking-widest mb-3"
          >
            // Global Partners
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-10%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="font-serif text-2xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white leading-tight"
          >
            Partners© — Scalable systems{" "}
            <span className="text-[#888] inline-block">
              spanning software infrastructure, distributed AI computing, and street-native media environments.
            </span>
          </motion.h2>
        </div>

        {/* Marquee Loop of Clients */}
        <div className="relative w-full overflow-hidden border-y border-white/10 py-10 my-12 bg-[#111111]/30 select-none">
          <div className="flex gap-20 w-max animate-[marquee_25s_linear_infinite]">
            
            {/* Render twice for continuous loop */}
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, index) => (
              <div key={index} className="flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-350">
                <span className="font-mono text-sm text-red-600">{logo.symbol}</span>
                <span className="font-sans font-medium text-lg sm:text-xl tracking-wider uppercase">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-33.33%); }
          }
        `}</style>

      </div>

    </section>
  );
}
