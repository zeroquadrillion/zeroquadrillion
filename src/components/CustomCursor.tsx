import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [hoverText, setHoverText] = useState("SYS_PROBE");
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  // Core coordinates
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Lag Spring 1: Medium lag (primarily for the text indicator and reticle brackets)
  const midSpringConfig = { damping: 36, stiffness: 380, mass: 0.5 };
  const midLagX = useSpring(cursorX, midSpringConfig);
  const midLagY = useSpring(cursorY, midSpringConfig);

  // Lag Spring 2: Slow fluid lag (primarily for the outer dashed blueprint ring)
  const slowSpringConfig = { damping: 48, stiffness: 220, mass: 0.8 };
  const slowLagX = useSpring(cursorX, slowSpringConfig);
  const slowLagY = useSpring(cursorY, slowSpringConfig);

  useEffect(() => {
    const checkMobile = () => {
      const isTouchOrSmall = 
        !window.matchMedia("(pointer: fine)").matches || 
        window.innerWidth < 768;
      setIsMobile(isTouchOrSmall);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    // Enable only on fine pointer devices (mouse, trackpad)
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer || window.innerWidth < 768) {
      setIsVisible(false);
      return () => {
        window.removeEventListener("resize", checkMobile);
      };
    }

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setCoords({ x: e.clientX, y: e.clientY });
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const addHoverListeners = () => {
      const interactives = document.querySelectorAll(
        "a, button, [role='button'], input, textarea, select, .clickable-card, .cursor-pointer, [data-cursor], [onclick]"
      );
      
      interactives.forEach((el) => {
        el.addEventListener("mouseenter", () => {
          setIsHovered(true);
          const type = el.getAttribute("data-cursor") || el.tagName.toLowerCase();
          
          if (type === "button" || el.id.includes("btn") || el.id.includes("submit") || el.tagName.toLowerCase() === "button") {
            setHoverText("EXECUTE_CMD");
          } else if (type === "a" || el.tagName.toLowerCase() === "a") {
            setHoverText("GO_ROUTING");
          } else if (type === "input" || type === "textarea") {
            setHoverText("INPUT_TELEMETRY");
          } else if (el.id.includes("service-card")) {
            setHoverText("VIEW_SERVICE");
          } else if (el.closest("#works")) {
            setHoverText("VIEW_PROJECT");
          } else if (el.classList.contains("clickable-card") || el.classList.contains("cursor-pointer")) {
            setHoverText("VIEW_MODULE");
          } else {
            setHoverText("ALIGN_TARGET");
          }
        });
        el.addEventListener("mouseleave", () => {
          setIsHovered(false);
          setHoverText("SYS_PROBE");
        });
      });
    };

    addHoverListeners();

    // Hook newly injected dynamic components or mounts
    const observer = new MutationObserver(() => {
      addHoverListeners();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // Inject styling block to safely disable basic desktop browser cursor styles
    const styleEl = document.createElement("style");
    styleEl.innerHTML = `
      @media (pointer: fine) {
        body, a, button, [role="button"], input, textarea, select, img, .clickable-card, .cursor-pointer {
          cursor: none !important;
        }
      }
    `;
    document.head.appendChild(styleEl);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      observer.disconnect();
      if (styleEl && document.head.contains(styleEl)) {
        document.head.removeChild(styleEl);
      }
    };
  }, [cursorX, cursorY]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* 1. INFINITE ARCHITECT DESIGN CALIPER AXES (Whisper-thin micro blueprints) */}
      <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden mix-blend-difference">
        {/* Horizontal Guide Duo */}
        <motion.div
          className="absolute left-0 right-0 h-[1px] bg-white/[0.04]"
          style={{ y: cursorY }}
          animate={{
            transform: isHovered ? "translateY(-3px)" : "translateY(0px)",
            opacity: isHovered ? 0.35 : 0.8,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        />
        <motion.div
          className="absolute left-0 right-0 h-[1px] bg-white/[0.04]"
          style={{ y: cursorY }}
          animate={{
            transform: isHovered ? "translateY(3px)" : "translateY(0px)",
            opacity: isHovered ? 0.35 : 0,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        />

        {/* Vertical Guide Duo */}
        <motion.div
          className="absolute top-0 bottom-0 w-[1px] bg-white/[0.04]"
          style={{ x: cursorX }}
          animate={{
            transform: isHovered ? "translateX(-3px)" : "translateX(0px)",
            opacity: isHovered ? 0.35 : 0.8,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        />
        <motion.div
          className="absolute top-0 bottom-0 w-[1px] bg-white/[0.04]"
          style={{ x: cursorX }}
          animate={{
            transform: isHovered ? "translateX(3px)" : "translateX(0px)",
            opacity: isHovered ? 0.35 : 0,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        />
      </div>

      {/* 2. SLOW-LAGGING BLUEPRINT HALO RING (Trailing dynamic physics circle) */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 rounded-full border border-dashed border-white/10 pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center"
        style={{
          x: slowLagX,
          y: slowLagY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovered ? 1.4 : 0.4,
          opacity: isHovered ? 0.6 : 0.05,
          rotate: isHovered ? -90 : 0,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 30 }}
      >
        <span className="w-1.5 h-1.5 rounded-full border border-white/20 opacity-40" />
      </motion.div>

      {/* 3. PRECISION DIGITAL COORDINATES & TELEMETRY LABELS (Lagging smoothly behind reticle) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] font-mono text-[7px] tracking-[0.2em] uppercase select-none pl-[24px] pt-[18px] mix-blend-difference flex flex-col gap-0.5"
        style={{
          x: midLagX,
          y: midLagY,
          translateX: "0%",
          translateY: "0%",
        }}
        animate={{
          opacity: isHovered ? 0.95 : 0.45,
          scale: isHovered ? 1 : 0.92,
        }}
        transition={{ duration: 0.15 }}
      >
        <div className="flex items-center gap-1.5">
          <motion.span
            className={`font-semibold ${isHovered ? "text-red-500" : "text-white"}`}
            animate={{ letterSpacing: isHovered ? "0.22em" : "0.18em" }}
          >
            {isHovered ? `*_${hoverText}` : `//_${hoverText}`}
          </motion.span>
          {isHovered && (
            <motion.span
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-1.5 h-1.5 rounded-full bg-red-500"
            />
          )}
        </div>
        <span className="opacity-40 text-[6px]">
          X:{String(coords.x).padStart(4, "0")} // Y:{String(coords.y).padStart(4, "0")}
        </span>
      </motion.div>

      {/* 4. PRIMARY SURGICAL RETICLE (Ultra-crisp center point + corners) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 24 : 10,
          height: isHovered ? 24 : 10,
        }}
        transition={{ type: "spring", stiffness: 450, damping: 32 }}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Top-Left Bracket */}
          <motion.span
            className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-white"
            animate={{
              opacity: isHovered ? 1 : 0.4,
              borderColor: isHovered ? "rgba(255,100,100,0.9)" : "rgba(255,255,255,0.75)",
            }}
          />
          {/* Top-Right Bracket */}
          <motion.span
            className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-white"
            animate={{
              opacity: isHovered ? 1 : 0.4,
              borderColor: isHovered ? "rgba(255,100,100,0.9)" : "rgba(255,255,255,0.75)",
            }}
          />
          {/* Bottom-Left Bracket */}
          <motion.span
            className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-white"
            animate={{
              opacity: isHovered ? 1 : 0.4,
              borderColor: isHovered ? "rgba(255,100,100,0.9)" : "rgba(255,255,255,0.75)",
            }}
          />
          {/* Bottom-Right Bracket */}
          <motion.span
            className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-white"
            animate={{
              opacity: isHovered ? 1 : 0.4,
              borderColor: isHovered ? "rgba(255,100,100,0.9)" : "rgba(255,255,255,0.75)",
            }}
          />

          {/* Central ultra-crisp pointer point */}
          <motion.div
            className="w-1 h-1 rounded-none"
            animate={{
              backgroundColor: isHovered ? "rgb(239, 68, 68)" : "rgb(255, 255, 255)",
              scale: isHovered ? 1.5 : 1,
            }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
          />
        </div>
      </motion.div>
    </>
  );
}
