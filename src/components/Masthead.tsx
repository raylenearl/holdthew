import { useState } from "react";
import { Radio } from "lucide-react";

interface MastheadProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Masthead({ onNavigate, activeSection }: MastheadProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const headlines = [
    "🏆 2026 WOMEN'S FOOTBALL CHAMPIONS: WNFC: Texas Elite Spartans (9-0) | WFA PRO: Minnesota Vixen (8-1) | WFA D2: Baltimore Nighthawks (7-2) | AWFL: New York Knockout (10-0)!",
    "⚔️ WNFC IX CUP FINALS: Texas Elite Spartans cap perfect 9-0 season with 34-14 victory over San Diego Rebellion for 6th consecutive national title!",
    "👑 WFA PRO NATIONAL CHAMPIONSHIP: Minnesota Vixen (8-1) defeat Pittsburgh Passion 42-14 in Canton, OH on ESPN2 for 1st national title in franchise history!",
    "🦅 WFA D2 NATIONAL CHAMPIONSHIP: Baltimore Nighthawks (7-2) edge OKC Force 22-20 in Canton, OH to capture 1st national title in 19-year history!",
    "🥊 AWFL EMERALD BOWL III: Undefeated New York Knockout (10-0) defeat Carolina Stars 19-8 in San Antonio to claim inaugural AWFL crown!",
    "🔥 FINAL 2026 RANKINGS: Top 10 Cross-League Women's Football Rankings live — Texas Elite Spartans (#1), Minnesota Vixen (#2), New York Knockout (#3), Baltimore Nighthawks (#4)!",
    "⭐ WFA PRO AMERICAN FINAL: Minnesota Vixen rally from 14-0 down to stun previously undefeated Salt Lake Wildcats 23-20 on Michaela Duriskova's walk-off 39-yd FG!",
    "👑 DOVE CROWN AWARD: Darcy Leslie honored for exemplary leadership and athletic impact across women's football.",
  ];

  const navItems = [
    { id: "champions", label: "2026 Champions & Brackets" },
    { id: "rankings", label: "Final 2026 Women's Football Rankings" },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-[#F2F0EA] border-b border-black/10 pt-8 pb-4 relative z-30">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        
        {/* Top Header Grid */}
        <div className="flex border-b border-black/10 pb-4 justify-between items-center text-[10px] font-mono uppercase tracking-[0.2em] text-[#1A1A1A]/60 flex-wrap gap-x-6 gap-y-2">
          <div>
            <span>Issue #29 — Final 2026 Edition</span>
          </div>
          <div className="flex items-center gap-4 text-[9px] font-mono">
            <span className="opacity-40 uppercase tracking-widest">Follow:</span>
            <a href="https://instagram.com/holdthew" target="_blank" rel="noopener noreferrer" className="hover:text-black hover:underline tracking-widest font-black uppercase">Instagram</a>
            <span>•</span>
            <a href="https://facebook.com/holdthew" target="_blank" rel="noopener noreferrer" className="hover:text-black hover:underline tracking-widest font-black uppercase">Facebook</a>
            <span>•</span>
            <a href="https://www.youtube.com/@holdthew" target="_blank" rel="noopener noreferrer" className="hover:text-black hover:underline tracking-widest font-black uppercase">YouTube</a>
          </div>
          <div>
            <span>❖</span>
          </div>
        </div>

        {/* Big Editorial Title (Styled to exactly recreate the official transparent logo) */}
        <div className="text-center py-10 flex flex-col items-center">
          <div 
            onClick={() => handleNavClick("champions")}
            className="cursor-pointer select-none transition-all hover:opacity-90 flex items-center justify-center flex-wrap gap-x-4 sm:gap-x-6 text-[#1A1A1A]"
          >
            <span 
              className="font-black text-[45px] sm:text-[70px] md:text-[90px] lg:text-[104px] tracking-[0.04em] leading-none text-black select-none uppercase"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              HOLD THE
            </span>
            <span 
              className="font-black text-[52px] sm:text-[80px] md:text-[102px] lg:text-[118px] leading-none text-[#FF3B30] select-none uppercase font-serif"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              W
            </span>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#1A1A1A]/50 mt-6 max-w-lg mx-auto">
            YOUR INDEPENDENT SOURCE FOR WOMEN'S FOOTBALL
          </p>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex justify-stretch border-b border-black/10 my-4 text-center">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex-1 py-4 text-[10px] font-mono font-bold uppercase tracking-wider border-r border-black/10 last:border-r-0 transition-all cursor-pointer relative group ${
                  isActive
                    ? "bg-[#1A1A1A] text-white"
                    : "text-[#1A1A1A]/70 hover:text-black hover:bg-black/5"
                }`}
              >
                <span className={!isActive ? "group-hover:line-through" : ""}>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile Navigation Bar */}
        <div className="md:hidden flex items-center justify-between py-3 border-b border-black/10 mb-2">
          <span className="font-mono text-[10px] tracking-wider uppercase font-bold text-[#1A1A1A]">SELECT ISSUE SECTIONS</span>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="py-1 px-3 border border-black text-[10px] font-mono uppercase tracking-wider hover:bg-black hover:text-[#F2F0EA] transition-all"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>

        {/* Mobile menu dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden flex flex-col border border-black/20 bg-[#F2F0EA] p-2 absolute left-4 right-4 z-50 shadow-md">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`py-3 px-4 text-left font-mono text-[11px] font-bold uppercase transition-all flex justify-between items-center ${
                  activeSection === item.id
                    ? "bg-[#1A1A1A] text-[#F2F0EA]"
                    : "hover:bg-black/5 text-[#1A1A1A]"
                }`}
              >
                <span>{item.label}</span>
                {activeSection === item.id && <span className="text-[10px]">●</span>}
              </button>
            ))}
          </div>
        )}

        {/* Animated News Ticker */}
        <div className="bg-white border border-black/15 text-[#1A1A1A] py-2 px-4 flex items-center gap-3 mt-3 select-none overflow-hidden relative">
          <style>{`
            @keyframes ticker-scroll {
              0% {
                transform: translate3d(0, 0, 0);
              }
              100% {
                transform: translate3d(-50%, 0, 0);
              }
            }
            .animate-ticker-scroll {
              display: inline-flex;
              animation: ticker-scroll 90s linear infinite;
            }
            .animate-ticker-scroll:hover {
              animation-play-state: paused;
            }
          `}</style>
          <div className="flex items-center gap-1.5 font-mono text-[8px] uppercase font-bold px-2 py-0.5 bg-[#8b0000] text-[#F2F0EA] shrink-0 z-10 select-none">
            <Radio className="w-3 h-3 animate-pulse" />
            <span>BULLETIN—TICKER</span>
          </div>
          <div className="flex-1 font-mono text-[10px] font-semibold overflow-hidden relative flex items-center h-5">
            <div className="animate-ticker-scroll whitespace-nowrap uppercase tracking-tight select-none">
              <span className="inline-block pr-12">
                {headlines.join(" ❖ ")} ❖ 
              </span>
              <span className="inline-block pr-12">
                {headlines.join(" ❖ ")} ❖ 
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

