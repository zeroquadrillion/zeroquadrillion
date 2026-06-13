import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

interface HeaderProps {
  onMenuOpen: () => void;
}

export default function Header({ onMenuOpen }: HeaderProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "America/New_York",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      };
      const raw = new Intl.DateTimeFormat("en-US", options).format(new Date());
      setTime(raw);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      id="main-app-header"
      className="sticky top-0 z-30 w-full bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 py-3 md:py-5 px-3 min-[360px]:px-5 sm:px-6 md:px-12 grid grid-cols-3 items-center transition-all duration-300"
    >
      {/* Brand logo left column */}
      <div className="flex items-center text-left">
        <a
          id="header-brand-logo"
          href="#"
          className="font-serif text-[9px] min-[360px]:text-[10px] min-[400px]:text-xs sm:text-base md:text-lg tracking-[0.08em] sm:tracking-[0.18em] uppercase text-white hover:opacity-80 transition-opacity font-bold whitespace-nowrap"
        >
          ZEROQUADRILLION®
        </a>
      </div>

      {/* Menu controls middle column */}
      <div className="flex justify-center">
        <button
          id="header-menu-toggle"
          onClick={onMenuOpen}
          className="relative px-3 sm:px-6 py-1 sm:py-2 border border-white/15 rounded-full text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.25em] font-mono text-[#E5E5E5] hover:text-white hover:bg-white/5 hover:border-white/45 transition-all duration-300 shadow-sm whitespace-nowrap"
        >
          Menu
        </button>
      </div>

      {/* Location / Time right column */}
      <div className="flex justify-end items-center gap-1 sm:gap-2 text-right font-mono text-[9px] sm:text-xs text-[#888] tracking-wider uppercase">
        <Clock className="w-3 h-3 text-[#555] animate-pulse hidden md:inline" />
        <span className="font-semibold text-[#E5E5E5] hidden sm:inline">NYC</span>
        <span className="text-[#555] hidden sm:inline">|</span>
        <span className="text-[#E5E5E5] tabular-nums whitespace-nowrap">{time}</span>
      </div>
    </header>
  );
}
