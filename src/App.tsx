import { useState, useEffect } from "react";
import Masthead from "./components/Masthead";
import ChampionsShowcase from "./components/ChampionsShowcase";
import FinalTop26Rankings from "./components/FinalTop26Rankings";
import { Trophy } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("champions");

  // Smooth scroll helper
  const handleScrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Track active section during scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["champions", "rankings"];
      const scrollPosition = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F2F0EA] text-[#1A1A1A] selection:bg-[#8b0000] selection:text-white pb-16 font-sans relative">
      {/* Structural Gallery Border */}
      <div className="hidden lg:block absolute inset-0 border-[12px] border-white pointer-events-none z-40"></div>
      <div className="hidden lg:block fixed inset-0 border-[12px] border-white pointer-events-none z-50"></div>

      {/* Sticky Top Masthead & Title */}
      <Masthead 
        onNavigate={handleScrollToSection} 
        activeSection={activeSection} 
      />

      {/* Two-Column Artistic Grid Layout */}
      <div className="max-w-6xl mx-auto flex">
        
        {/* Curated Sidebar Rail */}
        <aside className="hidden lg:flex w-[80px] border-r border-black/10 flex-col items-center justify-between py-12 sticky top-[160px] h-[calc(100vh-200px)] shrink-0 select-none">
          <div className="[writing-mode:vertical-lr] rotate-180 text-[10px] font-mono font-bold uppercase tracking-[0.35em] text-[#1A1A1A]/40">HOLD THE W</div>
          <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
          <div className="[writing-mode:vertical-lr] text-[10px] font-mono font-bold uppercase tracking-[0.35em] text-[#1A1A1A]/40">EST. 2024</div>
        </aside>

        {/* Primary Content Stream */}
        <main className="flex-1 px-4 lg:px-12 py-8 overflow-hidden">
          
          {/* EDITORIAL COVER STORY BLOCK - 2026 SEASON FINALE */}
          <section className="bg-black text-white border-4 border-[#C5A059] rounded-none overflow-hidden mb-12 shadow-2xl relative">
            
            {/* Top Gold Banner Bar */}
            <div className="bg-[#C5A059] text-black font-mono text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] py-2 text-center border-b-2 border-black">
              ★ ★ ★ FINAL ISSUE OF 2026 ★ ★ ★
            </div>

            <div className="p-6 sm:p-10 bg-[#111111]">
              <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs font-black text-[#E5C158] uppercase mb-3 tracking-[0.2em] bg-black px-4 py-1.5 border border-[#C5A059]/40">
                  <Trophy className="w-4 h-4 text-[#E5C158]" />
                  <span>NATIONAL CHAMPIONSHIP COVER STORY</span>
                </div>

                <h2 className="font-display italic font-black text-3xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-[#E5C158] to-amber-100 uppercase tracking-tight leading-none mb-4">
                  2026 Women's Football Champions
                </h2>

                <p className="font-serif text-amber-50/90 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto mb-8 text-center">
                  The 2026 season ended with four champions who earned every inch: Texas closing a 9-0 campaign for a sixth straight IX Cup, Minnesota breaking through for its first national title in Canton, Baltimore capturing its first crown in 19 years, and New York running the table at 10-0 in Emerald Bowl III. Across every league, the year belonged to the teams that delivered when everything was on the line.
                </p>

                {/* 4 LEAGUE CHAMPIONS SUMMARY GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs uppercase tracking-wide text-left mb-6">
                  <div className="bg-black border border-[#C5A059]/50 p-4">
                    <span className="block text-[10px] font-bold text-amber-300 border-b border-[#C5A059]/30 pb-1 mb-2">WNFC CHAMPION</span>
                    <span className="font-black text-white text-sm">TEXAS ELITE SPARTANS</span>
                    <span className="block font-bold text-[#E5C158] text-[10px] mt-1">(9-0 PERFECT)</span>
                  </div>
                  <div className="bg-black border border-[#C5A059]/50 p-4">
                    <span className="block text-[10px] font-bold text-amber-300 border-b border-[#C5A059]/30 pb-1 mb-2">WFA PRO CHAMPION</span>
                    <span className="font-black text-white text-sm">MINNESOTA VIXEN</span>
                    <span className="block font-bold text-[#E5C158] text-[10px] mt-1">(8-1 NATIONAL)</span>
                  </div>
                  <div className="bg-black border border-[#C5A059]/50 p-4">
                    <span className="block text-[10px] font-bold text-amber-300 border-b border-[#C5A059]/30 pb-1 mb-2">WFA D2 CHAMPION</span>
                    <span className="block font-black text-white text-sm">BALTIMORE NIGHTHAWKS</span>
                    <span className="block font-bold text-[#E5C158] text-[10px] mt-1">(7-2 DIVISION II)</span>
                  </div>
                  <div className="bg-black border border-[#C5A059]/50 p-4">
                    <span className="block text-[10px] font-bold text-amber-300 border-b border-[#C5A059]/30 pb-1 mb-2">AWFL CHAMPION</span>
                    <span className="font-black text-white text-sm">NEW YORK KNOCKOUT</span>
                    <span className="block font-bold text-[#E5C158] text-[10px] mt-1">(10-0 UNDEFEATED)</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#C5A059]/30 flex flex-wrap justify-between items-center text-[10px] font-mono uppercase text-amber-200/70 gap-2">
                  <span>HOLD THE W EDITORIAL BOARD — ISSUE #29 (FINAL 2026 EDITION)</span>
                  <span className="font-black underline text-[#E5C158] cursor-pointer hover:text-white" onClick={() => handleScrollToSection("champions")}>
                    EXPLORE FULL CHAMPIONS SHOWCASE ↓
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 1: 2026 CHAMPIONS (INCLUDING PLAYOFF BRACKETS) */}
          <div id="champions" className="mb-12 scroll-mt-24 space-y-12">
            <ChampionsShowcase />
          </div>

          {/* SECTION 2: FINAL 2026 WOMEN'S FOOTBALL RANKINGS */}
          <div id="rankings" className="mb-12 scroll-mt-24">
            <FinalTop26Rankings />
          </div>

          {/* TECHNICAL FOOTER BAR */}
          <footer className="mt-16 border-t border-black/15 pt-8 text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/60 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div className="space-y-1">
              <p className="font-black text-[#1A1A1A]">Hold The W • Your Independent Source for Women's Football • © 2024-2026 • <a href="/issue-28.html" target="_blank" rel="noopener noreferrer" className="hover:text-[#8b0000] hover:underline font-bold">Previous Issue (Issue #28)</a></p>
            </div>
            <div className="flex items-center gap-4 text-[9px] font-mono tracking-widest">
              <span className="opacity-40 uppercase">Socials:</span>
              <a href="https://instagram.com/holdthew" target="_blank" rel="noopener noreferrer" className="hover:text-[#8b0000] hover:underline uppercase font-bold">Instagram</a>
              <span>•</span>
              <a href="https://facebook.com/holdthew" target="_blank" rel="noopener noreferrer" className="hover:text-[#8b0000] hover:underline uppercase font-bold">Facebook</a>
              <span>•</span>
              <a href="https://www.youtube.com/@holdthew" target="_blank" rel="noopener noreferrer" className="hover:text-[#8b0000] hover:underline uppercase font-bold">YouTube</a>
            </div>
          </footer>

        </main>
      </div>
    </div>
  );
}
