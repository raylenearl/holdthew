import React, { useState } from "react";
import { Trophy, Shield, Star, Award, Calendar, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export default function BaltimoreNighthawksFeature() {
  const [activeTab, setActiveTab] = useState<"narrative" | "schedule">("narrative");

  const regularSeasonGames = [
    { date: "April 25, 2026", opponent: "Richmond Black Widows", location: "Home", score: "14 - 12", result: "W", notes: "Clutch Home Opener Victory" },
    { date: "May 2, 2026", opponent: "D.C. Divas", location: "Away", score: "12 - 55", result: "L", notes: "Inter-Division Road Challenge" },
    { date: "May 9, 2026", opponent: "Richmond Black Widows", location: "Away", score: "28 - 29", result: "L", notes: "Heartbreaking 1-Point Road Battle" },
    { date: "May 16, 2026", opponent: "Philly Phantomz", location: "Home", score: "28 - 22", result: "W", notes: "Bounce-Back Conference Win" },
    { date: "May 30, 2026", opponent: "Columbus Chaos", location: "Home", score: "58 - 8", result: "W", notes: "High-Powered Offensive Outburst" },
    { date: "June 13, 2026", opponent: "Maine Mayhem", location: "Away", score: "71 - 0", result: "W", notes: "Shutout Regular Season Finale" },
  ];

  const playoffGames = [
    { round: "D2 Quarterfinals", opponent: "West Palm Beach Coyotes", score: "15 - 6", result: "W", date: "June 27, 2026", notes: "Road Defensive Masterclass" },
    { round: "D2 Semifinals", opponent: "Atlanta Rage", score: "34 - 6", result: "W", date: "July 11, 2026", notes: "Dominant Home Victory" },
    { round: "WFA D2 Championship", opponent: "OKC Force", score: "22 - 20", result: "W", date: "July 24, 2026", notes: "WFA Division II National Title" },
  ];

  return (
    <section id="nighthawks" className="bg-white border-2 border-black p-6 sm:p-10 mb-12 rounded-none shadow-none relative overflow-hidden scroll-mt-24">
      
      {/* Top Editorial Banner */}
      <div className="flex flex-wrap items-center justify-between border-b border-black/10 pb-4 mb-6 gap-3">
        <div className="flex items-center gap-2">
          <span className="bg-[#1A1A1A] text-amber-300 font-mono text-[9px] uppercase tracking-[0.25em] font-black px-3 py-1">
            WFA DIVISION II NATIONAL CHAMPIONS
          </span>
          <span className="font-mono text-[10px] text-gray-500 font-bold uppercase tracking-wider hidden sm:inline">
            HEAD COACH: MIKE LYNN
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#8b0000] font-black uppercase tracking-widest">
          <Trophy className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
          <span>2026 WFA D2 TITLE WINNERS</span>
        </div>
      </div>

      {/* Main Header & Tab Nav */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-black/10 pb-6 mb-8 gap-4">
        <div>
          <div className="inline-block font-mono text-[10px] font-black text-amber-900 bg-amber-100 border border-amber-300 px-2.5 py-0.5 uppercase tracking-widest mb-2">
            7-2 OVERALL RECORD • 3-0 POSTSEASON SWEEP
          </div>
          <h2 className="font-display italic font-black text-3xl sm:text-5xl text-[#1A1A1A] leading-none uppercase tracking-tight">
            Nighthawks Soar to WFA D2 Crown with 22-20 Championship Triumph
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-gray-600 mt-3 leading-snug max-w-3xl">
            Led by Head Coach Mike Lynn, Baltimore navigated a rugged regular season before mounting a flawless playoff run—punctuated by a gritty 22-20 road victory over OKC Force in the final.
          </p>
        </div>

        {/* View Toggle Buttons */}
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => setActiveTab("narrative")}
            className={`px-4 py-2 font-mono text-[10px] font-black uppercase tracking-wider border cursor-pointer transition-all ${
              activeTab === "narrative"
                ? "bg-black text-[#F2F0EA] border-black"
                : "bg-white text-gray-700 border-black/20 hover:border-black"
            }`}
          >
            📰 Season Recap
          </button>
          <button
            onClick={() => setActiveTab("schedule")}
            className={`px-4 py-2 font-mono text-[10px] font-black uppercase tracking-wider border cursor-pointer transition-all ${
              activeTab === "schedule"
                ? "bg-black text-[#F2F0EA] border-black"
                : "bg-white text-gray-700 border-black/20 hover:border-black"
            }`}
          >
            🗓️ 7-2 Schedule & Game Log
          </button>
        </div>
      </div>

      {activeTab === "narrative" ? (
        /* Narrative Mode */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Narrative Main Text */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Original Commentary */}
            <div className="space-y-4 font-serif text-sm text-gray-800 leading-relaxed text-justify">
              <p>
                The Baltimore Nighthawks' path to the 2026 WFA Division II Championship required resilience and tactical poise. Under the leadership of <strong>Head Coach Mike Lynn</strong>, Baltimore posted a solid 4-2 regular season ledger, closing out the spring with consecutive victories over Philly, Columbus, and Maine—outscoring those opponents by a combined 157-30 margin.
              </p>

              <p>
                When the postseason arrived, Baltimore elevated its execution to another tier. In the opening round, the Nighthawks traveled south to stifle West Palm Beach 15-6 behind disciplined front-seven play. Returning home for the semifinals, Baltimore delivered a commanding 34-6 performance against Atlanta to book their ticket to the national title match.
              </p>

              <p>
                On July 24 in the championship clash against OKC Force, Baltimore engaged in a dramatic back-and-forth battle. Clutch third-down conversions and pivotal defensive stops inside the final two minutes enabled Baltimore to hang on for a 22-20 victory, bringing the WFA Division II trophy home to Maryland.
              </p>
            </div>

            {/* Quick Stats Grid */}
            <div className="bg-[#F2F0EA] p-4 border border-black/10 font-mono text-[11px] grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-2 bg-white border border-black/10">
                <div className="text-gray-400 text-[9px] font-bold uppercase">HEAD COACH</div>
                <div className="font-black text-[#1A1A1A] text-sm mt-0.5">Mike Lynn</div>
              </div>
              <div className="p-2 bg-white border border-black/10">
                <div className="text-gray-400 text-[9px] font-bold uppercase">REGULAR SEASON</div>
                <div className="font-black text-[#1A1A1A] text-sm mt-0.5">4 - 2</div>
              </div>
              <div className="p-2 bg-white border border-black/10">
                <div className="text-gray-400 text-[9px] font-bold uppercase">POSTSEASON RUN</div>
                <div className="font-black text-[#8b0000] text-sm mt-0.5">3 - 0</div>
              </div>
              <div className="p-2 bg-white border border-black/10">
                <div className="text-gray-400 text-[9px] font-bold uppercase">OVERALL RECORD</div>
                <div className="font-black text-green-700 text-sm mt-0.5">7 - 2</div>
              </div>
            </div>

          </div>

          {/* Right Column: Championship Box Score */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-[#F2F0EA] border-2 border-black p-5 rounded-none shadow-none">
              <div className="border-b border-black/10 pb-3 mb-4 flex justify-between items-center font-mono text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]">
                <span>WFA D2 FINALS BOX SCORE</span>
                <span className="text-[#8b0000]">FINAL</span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center bg-black text-white p-3 font-mono">
                  <div>
                    <span className="font-serif italic font-black text-base block leading-tight">BALTIMORE NIGHTHAWKS</span>
                    <span className="text-[9px] text-amber-300 uppercase tracking-widest font-bold">2026 D2 CHAMPIONS (7-2)</span>
                  </div>
                  <span className="font-display font-black text-3xl text-amber-300">22</span>
                </div>

                <div className="flex justify-between items-center bg-white border border-black/10 p-3 font-mono text-gray-700">
                  <div>
                    <span className="font-serif italic font-bold text-base block text-black leading-tight">OKC FORCE</span>
                    <span className="text-[9px] text-gray-400 uppercase tracking-widest">WFA D2 RUNNER-UP</span>
                  </div>
                  <span className="font-display font-black text-2xl text-black">20</span>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-dashed border-black/20 space-y-2 font-mono text-[10px]">
                <div className="flex justify-between">
                  <span className="text-gray-500 font-bold uppercase">HEAD COACH:</span>
                  <span className="font-black text-black">Mike Lynn</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-bold uppercase">POSTSEASON OUTSCORE:</span>
                  <span className="font-black text-black">71 - 32 (+39)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-bold uppercase">TITLE GAME:</span>
                  <span className="font-black text-[#8b0000]">July 24, 2026</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      ) : (
        /* Schedule Log Mode */
        <div className="space-y-10">
          
          {/* Regular Season Table */}
          <div className="space-y-3">
            <div className="bg-black text-white px-4 py-2 font-mono text-xs font-black uppercase tracking-wider flex items-center justify-between">
              <span>2026 REGULAR SEASON SCHEDULE & RESULTS (4-2)</span>
              <span className="text-amber-300 text-[10px]">HEAD COACH: MIKE LYNN</span>
            </div>

            <div className="overflow-x-auto border border-black/10">
              <table className="w-full text-left border-collapse font-mono text-[11px]">
                <thead>
                  <tr className="bg-[#F2F0EA] border-b border-black/10 uppercase text-[9px] font-black text-gray-600 tracking-wider">
                    <th className="py-2.5 px-3">DATE</th>
                    <th className="py-2.5 px-4 font-serif italic text-xs text-black">OPPONENT</th>
                    <th className="py-2.5 px-2 text-center">LOC</th>
                    <th className="py-2.5 px-3 text-center">SCORE</th>
                    <th className="py-2.5 px-2 text-center">RESULT</th>
                    <th className="py-2.5 px-3 hidden sm:table-cell">SUMMARY</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 bg-white">
                  {regularSeasonGames.map((game, idx) => (
                    <tr key={idx} className="hover:bg-black/5 transition-colors">
                      <td className="py-3 px-3 font-bold text-gray-500 whitespace-nowrap">{game.date}</td>
                      <td className="py-3 px-4 font-serif italic font-black text-black text-sm">{game.opponent}</td>
                      <td className="py-3 px-2 text-center font-bold text-gray-600">{game.location}</td>
                      <td className="py-3 px-3 text-center font-black text-black">{game.score}</td>
                      <td className="py-3 px-2 text-center">
                        <span className={`font-mono font-black text-[10px] px-2 py-0.5 border ${
                          game.result === "W"
                            ? "bg-green-100 text-green-800 border-green-300"
                            : "bg-red-100 text-red-800 border-red-300"
                        }`}>
                          {game.result}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-gray-500 text-[10px] hidden sm:table-cell">{game.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Postseason Table */}
          <div className="space-y-3">
            <div className="bg-[#1A1A1A] text-white px-4 py-2 font-mono text-xs font-black uppercase tracking-wider flex items-center justify-between">
              <span>2026 WFA D2 POSTSEASON CHAMPIONSHIP RUN (3-0)</span>
              <span className="text-amber-300 text-[10px]">NATIONAL CHAMPIONS</span>
            </div>

            <div className="overflow-x-auto border border-black/10">
              <table className="w-full text-left border-collapse font-mono text-[11px]">
                <thead>
                  <tr className="bg-[#F2F0EA] border-b border-black/10 uppercase text-[9px] font-black text-gray-600 tracking-wider">
                    <th className="py-2.5 px-3">POSTSEASON ROUND</th>
                    <th className="py-2.5 px-4 font-serif italic text-xs text-black">OPPONENT</th>
                    <th className="py-2.5 px-3 text-center">DATE</th>
                    <th className="py-2.5 px-3 text-center">SCORE</th>
                    <th className="py-2.5 px-2 text-center">RESULT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 bg-white">
                  {playoffGames.map((game, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/50 transition-colors">
                      <td className="py-3 px-3 font-black text-[#8b0000] uppercase text-[10px] whitespace-nowrap">{game.round}</td>
                      <td className="py-3 px-4 font-serif italic font-black text-black text-sm">{game.opponent}</td>
                      <td className="py-3 px-3 text-center text-gray-500">{game.date}</td>
                      <td className="py-3 px-3 text-center font-black text-black text-xs">{game.score}</td>
                      <td className="py-3 px-2 text-center">
                        <span className="bg-amber-200 text-amber-900 font-mono font-black text-[10px] px-2 py-0.5 border border-amber-400">
                          {game.result}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

    </section>
  );
}
