import React, { useState } from "react";
import { Heart, Trophy, Sparkles, Shield, Star, Award, Calendar, MapPin, ChevronRight, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export default function NewYorkKnockoutFeature() {
  const [activeTab, setActiveTab] = useState<"narrative" | "schedule">("narrative");

  const regularSeasonGames = [
    { date: "April 11, 2026", opponent: "Ontario MIFA All-Stars", location: "Home", score: "54 - 6", result: "W", notes: "Season Opener Dominance" },
    { date: "April 18, 2026", opponent: "RVA Lady Tomahawks", location: "Home", score: "55 - 18", result: "W", notes: "High-Octane Offense" },
    { date: "April 25, 2026", opponent: "Connecticut Ambush", location: "Away", score: "41 - 14", result: "W", notes: "Road Victory" },
    { date: "May 9, 2026", opponent: "Virginia Lady Eagles", location: "Home", score: "53 - 36", result: "W", notes: "Offensive Shootout" },
    { date: "May 16, 2026", opponent: "Ontario MIFA All-Stars", location: "Away", score: "48 - 0", result: "W", notes: "Shutout On The Road" },
    { date: "May 30, 2026", opponent: "Upstate Lady Predators", location: "Away", score: "35 - 6", result: "W", notes: "Divisional Clash" },
  ];

  const playoffGames = [
    { round: "Round 1", opponent: "River City Sting", score: "49 - 0", result: "W", date: "June 20, 2026", notes: "Opening Postseason Shutout" },
    { round: "Round 2", opponent: "Upstate Predators", score: "46 - 20", result: "W", date: "June 27, 2026", notes: "Quarterfinal Showdown" },
    { round: "Conference Championship", opponent: "Columbus Mystic", score: "20 - 12", result: "W", date: "July 11, 2026", notes: "Conference Crown Sealed" },
    { round: "Emerald Bowl III (Finals)", opponent: "Carolina Stars", score: "19 - 8", result: "W", date: "July 25, 2026", notes: "AWFL League Championship (San Antonio)" },
  ];

  return (
    <section className="bg-white border-2 border-black p-6 sm:p-10 mb-12 shadow-none rounded-none relative overflow-hidden">
      
      {/* Top Editorial Tag */}
      <div className="flex flex-wrap items-center justify-between border-b border-black/10 pb-4 mb-6 gap-3">
        <div className="flex items-center gap-2">
          <span className="bg-[#8b0000] text-white font-mono text-[9px] uppercase tracking-[0.25em] font-black px-3 py-1">
            AWFL EMERALD BOWL III COVERAGE
          </span>
          <span className="font-mono text-[10px] text-gray-500 font-bold uppercase tracking-wider hidden sm:inline">
            San Antonio, TX • July 2026
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#8b0000] font-black uppercase tracking-widest">
          <Heart className="w-3.5 h-3.5 fill-[#8b0000]" />
          <span>In Memory of Merry Alessi</span>
        </div>
      </div>

      {/* Main Header & Subnav */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-black/10 pb-6 mb-8 gap-4">
        <div>
          <div className="inline-block font-mono text-[10px] font-black text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-0.5 uppercase tracking-widest mb-2">
            INAUGURAL AWFL SEASON • PERFECT 10-0 CHAMPIONS (#2 SEED)
          </div>
          <h2 className="font-display italic font-black text-3xl sm:text-5xl text-[#1A1A1A] leading-none uppercase tracking-tight">
            Grief Into Glory: Knockout Cap Emotional Run with Emerald Bowl Title
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-gray-600 mt-3 leading-snug max-w-3xl">
            In their first year in the American Women’s Football League, New York turned heart-wrenching loss into inspiration—defeating Carolina 19-8 in San Antonio to complete an unblemished 10-0 season.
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
            📰 Championship Story
          </button>
          <button
            onClick={() => setActiveTab("schedule")}
            className={`px-4 py-2 font-mono text-[10px] font-black uppercase tracking-wider border cursor-pointer transition-all ${
              activeTab === "schedule"
                ? "bg-black text-[#F2F0EA] border-black"
                : "bg-white text-gray-700 border-black/20 hover:border-black"
            }`}
          >
            🗓️ 10-0 Game Log & Schedule
          </button>
        </div>
      </div>

      {activeTab === "narrative" ? (
        /* Narrative Mode */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Editorial Headline & Narrative */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Memorial Tribute Callout Box */}
            <div className="bg-[#1A1A1A] text-white p-5 border-l-4 border-[#8b0000] rounded-none">
              <div className="flex items-center gap-2 text-[#E5C158] font-mono text-[10px] font-black uppercase tracking-widest mb-1.5">
                <Heart className="w-4 h-4 fill-[#E5C158]" />
                <span>THE INSPIRATION BEHIND THE CHAMPIONSHIP MARCH</span>
              </div>
              <p className="font-serif text-sm leading-relaxed text-gray-200">
                On the morning of their postseason opener, players and staff gathered to bid farewell to Merry Alessi—a beloved former Knockout player and assistant GM who passed away from breast cancer on June 5. Later that evening, the Knockout channeled their grief into a resounding 49-0 opening-round win over River City, launching a dedicated 4-game playoff run in her honor.
              </p>
            </div>

            {/* Detailed Game Narrative */}
            <div className="space-y-4 font-serif text-sm text-gray-800 leading-relaxed text-justify">
              <p>
                Following a dominant 6-0 regular season sweep, the Knockout entered the AWFL postseason seeded second overall. Their tournament run proved overpowering across every round: dismantling River City 49-0 in the quarterfinals, outscoring the Upstate Predators 46-20 in the semifinals, and securing the conference title with a 20-12 victory over the Columbus Mystic.
              </p>

              <p>
                In the Emerald Bowl III finale in San Antonio, the Carolina Stars initially put New York on its heels. Carolina capitalized on the opening possession, stringing together a touchdown drive and successful two-point conversion to stake an early 8-0 lead.
              </p>

              <p>
                New York responded decisively just before the half. Signal-caller <strong>Eden Messemer</strong> executed a crisp fake and sprinted 8 yards into the end zone on a keeper, narrowing the deficit to 8-6 heading into the locker room.
              </p>

              <p>
                The Knockout seized full control immediately after halftime. On the second play of the third quarter, playmaker <strong>Katie Salisbury</strong> found a gap and sped 34 yards for the go-ahead touchdown, pushing New York ahead 12-8. Salisbury later hauled in a 16-yard touchdown strike from Messemer to lock down the 19-8 victory, cementing an undefeated 10-0 inaugural championship season.
              </p>
            </div>

            {/* Summary Highlights */}
            <div className="bg-[#F2F0EA] p-4 border border-black/10 font-mono text-[11px] grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-2 bg-white border border-black/10">
                <div className="text-gray-400 text-[9px] font-bold uppercase">REGULAR SEASON</div>
                <div className="font-black text-[#1A1A1A] text-sm mt-0.5">6 - 0</div>
              </div>
              <div className="p-2 bg-white border border-black/10">
                <div className="text-gray-400 text-[9px] font-bold uppercase">PLAYOFF RUN</div>
                <div className="font-black text-[#8b0000] text-sm mt-0.5">4 - 0</div>
              </div>
              <div className="p-2 bg-white border border-black/10">
                <div className="text-gray-400 text-[9px] font-bold uppercase">OVERALL RECORD</div>
                <div className="font-black text-[#1A1A1A] text-sm mt-0.5">10 - 0</div>
              </div>
              <div className="p-2 bg-white border border-black/10">
                <div className="text-gray-400 text-[9px] font-bold uppercase">CHAMPIONSHIP</div>
                <div className="font-black text-green-700 text-sm mt-0.5">19 - 8 W</div>
              </div>
            </div>
          </div>

          {/* Right Column: Game Stats & Box Score Card */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Official Box Score Box */}
            <div className="bg-[#F2F0EA] border-2 border-black p-5 rounded-none shadow-none">
              <div className="border-b border-black/10 pb-3 mb-4 flex justify-between items-center font-mono text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]">
                <span>EMERALD BOWL III BOX SCORE</span>
                <span className="text-[#8b0000]">FINAL</span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center bg-black text-white p-3 font-mono">
                  <div>
                    <span className="font-serif italic font-black text-base block leading-tight">NEW YORK KNOCKOUT</span>
                    <span className="text-[9px] text-amber-300 uppercase tracking-widest font-bold">2026 AWFL CHAMPIONS (10-0)</span>
                  </div>
                  <span className="font-display font-black text-3xl text-amber-300">19</span>
                </div>

                <div className="flex justify-between items-center bg-white border border-black/10 p-3 font-mono text-gray-700">
                  <div>
                    <span className="font-serif italic font-bold text-base block text-black leading-tight">CAROLINA STARS</span>
                    <span className="text-[9px] text-gray-400 uppercase tracking-widest">AWFL RUNNER-UP</span>
                  </div>
                  <span className="font-display font-black text-2xl text-black">8</span>
                </div>
              </div>

              {/* Quarter Breakdown Table */}
              <div className="mt-4 pt-3 border-t border-black/10 font-mono text-[10px] text-center">
                <div className="grid grid-cols-6 font-black uppercase text-gray-500 border-b border-black/10 pb-1 mb-1">
                  <span className="col-span-2 text-left">TEAM</span>
                  <span>Q1</span>
                  <span>Q2</span>
                  <span>Q3</span>
                  <span>Q4</span>
                </div>
                <div className="grid grid-cols-6 font-bold text-black py-0.5">
                  <span className="col-span-2 text-left font-serif italic text-xs">New York</span>
                  <span>0</span>
                  <span>6</span>
                  <span>13</span>
                  <span>0</span>
                </div>
                <div className="grid grid-cols-6 text-gray-600 py-0.5">
                  <span className="col-span-2 text-left font-serif italic text-xs">Carolina</span>
                  <span>8</span>
                  <span>0</span>
                  <span>0</span>
                  <span>0</span>
                </div>
              </div>

              {/* Key Performers */}
              <div className="mt-5 pt-3 border-t border-dashed border-black/20 space-y-2 font-mono text-[10px]">
                <div className="flex justify-between">
                  <span className="text-gray-500 font-bold uppercase">EDEN MESSEMER (QB):</span>
                  <span className="font-black text-black">2 TDs (1 Rush, 1 Pass)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-bold uppercase">KATIE SALISBURY (RB/WR):</span>
                  <span className="font-black text-black">2 TDs (34y Rush, 16y Rec)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-bold uppercase">SEEDING:</span>
                  <span className="font-black text-[#8b0000]">#2 Playoff Seed</span>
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
              <span>2026 REGULAR SEASON SCHEDULE & RESULTS (6-0)</span>
              <span className="text-amber-300 text-[10px]">PERFECT REGULAR SEASON</span>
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
                    <th className="py-2.5 px-3 hidden sm:table-cell">NOTES</th>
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
                        <span className="bg-green-100 text-green-800 font-mono font-black text-[10px] px-2 py-0.5 border border-green-300">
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

          {/* Postseason Bracket & Results Table */}
          <div className="space-y-3">
            <div className="bg-[#8b0000] text-white px-4 py-2 font-mono text-xs font-black uppercase tracking-wider flex items-center justify-between">
              <span>2026 AWFL PLAYOFFS (#2 SEED • 4-0 CHAMPIONSHIP RUN)</span>
              <span className="text-amber-300 text-[10px]">EMERALD BOWL III CHAMPIONS</span>
            </div>

            <div className="overflow-x-auto border border-black/10">
              <table className="w-full text-left border-collapse font-mono text-[11px]">
                <thead>
                  <tr className="bg-[#F2F0EA] border-b border-black/10 uppercase text-[9px] font-black text-gray-600 tracking-wider">
                    <th className="py-2.5 px-3">PLAYOFF ROUND</th>
                    <th className="py-2.5 px-4 font-serif italic text-xs text-black">OPPONENT</th>
                    <th className="py-2.5 px-3 text-center">SCORE</th>
                    <th className="py-2.5 px-2 text-center">RESULT</th>
                    <th className="py-2.5 px-3">KEY HIGHLIGHT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 bg-white">
                  {playoffGames.map((game, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/50 transition-colors">
                      <td className="py-3 px-3 font-black text-[#8b0000] uppercase text-[10px] whitespace-nowrap">{game.round}</td>
                      <td className="py-3 px-4 font-serif italic font-black text-black text-sm">{game.opponent}</td>
                      <td className="py-3 px-3 text-center font-black text-black text-xs">{game.score}</td>
                      <td className="py-3 px-2 text-center">
                        <span className="bg-amber-200 text-amber-900 font-mono font-black text-[10px] px-2 py-0.5 border border-amber-400">
                          {game.result}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-gray-700 text-[10px] font-bold">{game.notes}</td>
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
