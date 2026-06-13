import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const TARGET_WORD = "ZEROQUADRILLION";

export default function TextPreloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let currentProgress = 0;
    
    // Smooth, organic easing for progress ticks
    const interval = setInterval(() => {
      // Slower, consistent yet organic increments
      const increment = Math.floor(Math.random() * 4) + 2;
      currentProgress = Math.min(currentProgress + increment, 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        // Hold at 100% for brief elegant stillness, then exit smoothly
        const exitTimer = setTimeout(() => {
          setIsExiting(true);
          const completeTimer = setTimeout(() => {
            onComplete();
          }, 800);
          return () => clearTimeout(completeTimer);
        }, 500);
        return () => clearTimeout(exitTimer);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
          }}
          className="fixed inset-0 bg-[#0A0A0A] z-9999 flex flex-col justify-between p-8 sm:p-16 select-none overflow-hidden"
        >
          {/* Subtle Corner Markers (Architectural Blueprint details) */}
          <div className="absolute top-8 left-8 w-3 h-[1px] bg-white/20" />
          <div className="absolute top-8 left-8 w-[1px] h-3 bg-white/20" />
          <div className="absolute top-8 right-8 w-3 h-[1px] bg-white/20" />
          <div className="absolute top-8 right-8 w-[1px] h-3 bg-white/20" />
          <div className="absolute bottom-8 left-8 w-3 h-[1px] bg-white/20" />
          <div className="absolute bottom-8 left-8 w-[1px] h-3 bg-white/20" />
          <div className="absolute bottom-8 right-8 w-3 h-[1px] bg-white/20" />
          <div className="absolute bottom-8 right-8 w-[1px] h-3 bg-white/20" />

          {/* Top minimal header info */}
          <div className="flex justify-between items-center text-white/30 font-mono text-[9px] tracking-[0.25em] uppercase">
            <span className="flex items-center gap-2">
              <span className="w-1 h-1 bg-white/40 rounded-full animate-pulse" />
              SYSTEM.INIT
            </span>
            <span>2026 // EST_HOLDINGS</span>
          </div>

          {/* Centered Premium Typography with Smooth Stagger */}
          <div className="flex flex-col items-center justify-center text-center gap-8">
            <div className="relative flex justify-center items-center py-4">
              <div className="flex gap-1.5 sm:gap-3.5 tracking-[0.3em] sm:tracking-[0.5em] pl-2 sm:pl-4">
                {TARGET_WORD.split("").map((letter, i) => {
                  // Determine individual letter transparency based on overall progress
                  const revealThreshold = (i / TARGET_WORD.length) * 90;
                  const isRevealed = progress > revealThreshold;

                  return (
                    <motion.span
                      key={i}
                      animate={{ 
                        opacity: isRevealed ? 1 : 0.08,
                        y: isRevealed ? 0 : 5,
                        filter: isRevealed ? "blur(0px)" : "blur(1px)"
                      }}
                      transition={{ 
                        duration: 0.65, 
                        ease: [0.16, 1, 0.3, 1] 
                      }}
                      className="font-sans text-xs sm:text-[14px] md:text-[16px] font-medium tracking-[0.35em] text-white"
                    >
                      {letter}
                    </motion.span>
                  );
                })}
              </div>
            </div>

            {/* Micro horizontal progress indicator line - whisper thin */}
            <div className="relative w-36 sm:w-48 h-[1px] bg-white/[0.05]">
              <motion.div 
                className="absolute top-0 bottom-0 left-0 bg-white/40" 
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.3 }}
              />
            </div>
          </div>

          {/* Bottom stats and load state */}
          <div className="flex justify-between items-end text-white/30 font-mono text-[9px] tracking-[0.2em] uppercase">
            <div className="flex flex-col gap-1">
              <span className="text-white/20 text-[7px] tracking-[0.15em]">CORE PROCESS STATE</span>
              <span>ESTEEM MODULE LOADED</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-white/20 text-[7px]">INDEX</span>
              <span className="text-sm font-light text-white font-mono tabular-nums">
                {String(progress).padStart(3, "0")}
              </span>
              <span className="text-[8px] text-white/40">/100</span>
            </div>
          </div>

          {/* Clean ambient subtle dark background layer to support safe mount animations */}
          <div className="absolute inset-0 pointer-events-none z-[-1] bg-[#0A0A0A]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

