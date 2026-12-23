import React, { useState } from "react";
import { CHAMPIONS_2026 } from "../data";
import PlayoffBracket from "./PlayoffBracket";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, Sparkles, ChevronRight } from "lucide-react";

// Champion detailed schedules and narrative recaps
const CHAMPION_DETAILS = {
  "champ-wnfc": {
    story: [
      "Under Head Coach Odessa Jenkins, the Texas Elite Spartans delivered a masterclass in dominant football throughout 2026, culminating in an unblemished 9-0 campaign and their 6th consecutive IX Cup title.",
      "The Spartans' postseason run showcased physical, relentless execution on both sides of the ball. In the June 21 IX Cup Finals in Frisco, Texas, Texas outmatched the San Diego Rebellion 34-14, propelled by IX Cup MVP Michelle Angel's 4 total touchdowns.",
      "Texas' offensive trench unit was flawless during the playoffs, surrendering zero sacks while paving the way for over 220 rushing yards per postseason contest. With defensive front-seven pressure forcing key turnovers, the Spartans cemented their status as the premier dynasty in women's football."
    ],
    regularSeason: [
      { date: "March 28, 2026", opponent: "Mississippi Panthers", location: "Home", score: "14 - 6", result: "W", notes: "Season Opening Victory" },
      { date: "April 4, 2026", opponent: "Washington Prodigy", location: "Away", score: "26 - 6", result: "W", notes: "Eastern Road Victory" },
      { date: "April 18, 2026", opponent: "Chicago Winds", location: "Home", score: "28 - 0", result: "W", notes: "Home Shutout Performance" },
      { date: "April 25, 2026", opponent: "Tennessee Trojans", location: "Away", score: "68 - 0", result: "W", notes: "Offensive Power Explosion" },
      { date: "May 9, 2026", opponent: "Kansas City Glory", location: "Home", score: "40 - 6", result: "W", notes: "Dominant Home Victory" },
      { date: "May 16, 2026", opponent: "Mississippi Panthers", location: "Away", score: "40 - 12", result: "W", notes: "Unblemished Regular Season Sealed" },
    ],
    postseason: [
      { round: "Eastern Semifinals", opponent: "Atlanta Truth", score: "28 - 6", result: "W", date: "June 4, 2026", notes: "Postseason Opening Triumph" },
      { round: "Eastern Championship", opponent: "Washington Prodigy", score: "33 - 6", result: "W", date: "June 6, 2026", notes: "Eastern Conference Crown" },
      { round: "IX Cup Finals", opponent: "San Diego Rebellion", score: "34 - 14", result: "W", date: "June 21, 2026", notes: "6th Consecutive IX Cup Championship" },
    ]
  },
  "champ-wfa-pro": {
    story: [
      "America's longest continuously operating women's tackle football franchise (established in 1999) finally captured its long-awaited first national championship after entering 0-4 in prior title appearances. Guided by Head Coach Connor Lewis, the Minnesota Vixen dismantled the Pittsburgh Passion 42-14 on July 25 at Tom Benson Hall of Fame Stadium in Canton, Ohio.",
      "Minnesota reached the title stage after avenging its sole regular-season loss against St. Louis (37-16) and rallying from a 14-0 deficit to stun the previously undefeated Salt Lake Wildcats 23-20 on Michaela Duriskova's walk-off 39-yard field goal in the American Conference Championship.",
      "In Canton, Championship Game MVP Erin Kelley went 15-of-20 passing for 152 yards and two touchdowns—starting a flawless 11-for-11 in the first half—while Minnesota's ball-hawking defense forced five turnovers, highlighted by Paige Condie's 50-yard pick-six to seal an 8-1 championship season."
    ],
    regularSeason: [
      { date: "April 25, 2026", opponent: "St. Louis Slam", location: "Away", score: "24 - 7", result: "W", notes: "Season Opening Road Victory" },
      { date: "May 2, 2026", opponent: "Mile High Blaze", location: "Home", score: "62 - 20", result: "W", notes: "High-Octane Offensive Outburst" },
      { date: "May 9, 2026", opponent: "Houston Energy", location: "Away", score: "56 - 6", result: "W", notes: "Dominant Road Performance" },
      { date: "May 16, 2026", opponent: "Dallas Elite Mustangs", location: "Home", score: "58 - 0", result: "W", notes: "Home Shutout Performance" },
      { date: "May 30, 2026", opponent: "St. Louis Slam", location: "Home", score: "7 - 10", result: "L", notes: "Tight Defensive Duel" },
      { date: "June 6, 2026", opponent: "Tampa Bay Inferno", location: "Away", score: "55 - 21", result: "W", notes: "Regular Season Finale Triumph" },
    ],
    postseason: [
      { round: "Conference Semifinals", opponent: "St. Louis Slam", score: "37 - 16", result: "W", date: "June 27, 2026", notes: "Regular Season Defeat Avenged" },
      { round: "American Conf. Championship", opponent: "Salt Lake Wildcats", score: "23 - 20", result: "W", date: "July 11, 2026", notes: "39-Yd Walk-Off FG by Duriskova (Rallied from 14-0)" },
      { round: "WFA Pro Championship", opponent: "Pittsburgh Passion", score: "42 - 14", result: "W", date: "July 25, 2026", notes: "1st National Title in Franchise History (Canton, OH)" },
    ]
  },
  "champ-wfa-d2": {
    story: [
      "Under Head Coach Mike Lynn, the Baltimore Nighthawks compiled a 7-2 overall record (4-2 regular season) before sweeping through the WFA Division II bracket to capture the first national championship in the franchise's 19-year history.",
      "After closing the regular season with three straight blowout victories over Philly, Columbus, and Maine, Baltimore stifled West Palm Beach 15-6 on the road in the quarterfinals and powered past Atlanta Rage 34-6 in the semifinals.",
      "On July 24 at Tom Benson Hall of Fame Stadium in Canton, Ohio, Baltimore edged the previously undefeated OKC Force 22-20 in a thrilling back-and-forth battle to bring the WFA Division II crown home to Maryland."
    ],
    regularSeason: [
      { date: "April 25, 2026", opponent: "Richmond Black Widows", location: "Home", score: "14 - 12", result: "W", notes: "Clutch Home Opener Victory" },
      { date: "May 2, 2026", opponent: "D.C. Divas", location: "Away", score: "12 - 55", result: "L", notes: "Inter-Division Road Challenge" },
      { date: "May 9, 2026", opponent: "Richmond Black Widows", location: "Away", score: "28 - 29", result: "L", notes: "Heartbreaking 1-Point Battle" },
      { date: "May 16, 2026", opponent: "Philly Phantomz", location: "Home", score: "28 - 22", result: "W", notes: "Bounce-Back Conference Win" },
      { date: "May 30, 2026", opponent: "Columbus Chaos", location: "Home", score: "58 - 8", result: "W", notes: "High-Powered Offensive Outburst" },
      { date: "June 13, 2026", opponent: "Maine Mayhem", location: "Away", score: "71 - 0", result: "W", notes: "Shutout Regular Season Finale" },
    ],
    postseason: [
      { round: "D2 Quarterfinals", opponent: "West Palm Beach Coyotes", score: "15 - 6", result: "W", date: "June 27, 2026", notes: "Road Defensive Masterclass" },
      { round: "D2 Semifinals", opponent: "Atlanta Rage", score: "34 - 6", result: "W", date: "July 11, 2026", notes: "Dominant Home Victory" },
      { round: "WFA D2 Championship", opponent: "OKC Force", score: "22 - 20", result: "W", date: "July 24, 2026", notes: "1st National Title in Franchise History (Canton, OH)" },
    ]
  },
  "champ-awfl": {
    story: [
      "Under Head Coach Lou Butts, the New York Knockout achieved an unblemished 10-0 inaugural AWFL season (6-0 regular season, 4-0 postseason), securing Emerald Bowl III on July 25 in San Antonio, Texas.",
      "Playing their postseason in memory of former Knockout player and assistant GM Merry Alessi, the #2-seeded Knockout tore through the Northeast Conference bracket with victories over River City Sting (49-0), Upstate Predators (46-20), and Columbus Mystic (20-12).",
      "In Emerald Bowl III against Southwest Conference champion Carolina Stars, quarterback Eden Messemer and dual-threat playmaker Katie Salisbury rallied New York from an early 8-0 deficit with 19 unanswered points to claim a decisive 19-8 championship victory."
    ],
    regularSeason: [
      { date: "April 11, 2026", opponent: "Ontario MIFA All-Stars", location: "Home", score: "54 - 6", result: "W", notes: "Inaugural Franchise Kickoff" },
      { date: "April 18, 2026", opponent: "RVA Lady Tomahawks", location: "Home", score: "55 - 18", result: "W", notes: "High-Scoring Home Showcase" },
      { date: "April 25, 2026", opponent: "Connecticut Ambush", location: "Away", score: "41 - 14", result: "W", notes: "Road Division Triumph" },
      { date: "May 9, 2026", opponent: "Virginia Lady Eagles", location: "Home", score: "53 - 36", result: "W", notes: "Offensive Shootout Victory" },
      { date: "May 16, 2026", opponent: "Ontario MIFA All-Stars", location: "Away", score: "48 - 0", result: "W", notes: "Shutout On The Road" },
      { date: "May 30, 2026", opponent: "Upstate Lady Predators", location: "Away", score: "35 - 6", result: "W", notes: "Divisional Clash Victory" },
    ],
    postseason: [
      { round: "Round 1", opponent: "River City Sting", score: "49 - 0", result: "W", date: "June 20, 2026", notes: "Opening Postseason Shutout" },
      { round: "Round 2", opponent: "Upstate Predators", score: "46 - 20", result: "W", date: "June 27, 2026", notes: "Quarterfinal Showdown" },
      { round: "Conference Finals", opponent: "Columbus Mystic", score: "20 - 12", result: "W", date: "July 11, 2026", notes: "Conference Crown Sealed" },
      { round: "Emerald Bowl III", opponent: "Carolina Stars", score: "19 - 8", result: "W", date: "July 25, 2026", notes: "AWFL National Championship (San Antonio, TX)" },
    ]
  }
};

export default function ChampionsShowcase() {
  const [selectedChampId, setSelectedChampId] = useState<string>("champ-wnfc");
  const [activeTab, setActiveTab] = useState<"story" | "bracket" | "schedule">("story");

  const selectedChamp = CHAMPIONS_2026.find((c) => c.id === selectedChampId) || CHAMPIONS_2026[0];
  const details = CHAMPION_DETAILS[selectedChamp.id as keyof typeof CHAMPION_DETAILS] || CHAMPION_DETAILS["champ-wnfc"];

  const handleLogoError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.style.display = "none";
  };

  return (
    <section id="champions" className="mb-12 scroll-mt-24">
      
      {/* SECTION HEADER & MASTHEAD BANNER */}
      <div className="bg-[#1A1A1A] border-4 border-[#C5A059] p-6 sm:p-8 text-white rounded-none shadow-xl mb-6 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="text-center relative z-10 border-b border-[#C5A059]/30 pb-4 mb-6">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            <span className="text-[#C5A059] font-mono text-[10px] sm:text-xs font-black uppercase tracking-[0.25em]">
              OFFICIAL 2026 CHAMPIONS PORTAL
            </span>
          </div>

          <h2 className="font-display italic text-3xl sm:text-5xl font-black tracking-tight uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-[#E5C158] to-amber-100">
            2026 Women's Football League Champions
          </h2>

          <p className="font-mono text-[10px] sm:text-xs text-amber-100/70 uppercase tracking-widest mt-2">
            Select a champion below to explore their 2026 season story, playoff bracket, and full schedule
          </p>
        </div>

        {/* 4 CHAMPIONS INTERACTIVE SELECTOR STRIP */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative z-10">
          {CHAMPIONS_2026.map((champ) => {
            const isSelected = champ.id === selectedChampId;
            return (
              <button
                key={champ.id}
                onClick={() => setSelectedChampId(champ.id)}
                className={`p-4 border text-left cursor-pointer transition-all flex flex-col justify-between relative ${
                  isSelected
                    ? "bg-[#C5A059]/20 border-[#E5C158] shadow-lg ring-1 ring-[#E5C158]"
                    : "bg-black/60 border-white/10 hover:border-[#C5A059]/50 hover:bg-black/80"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 right-0 bg-[#E5C158] text-black font-mono text-[8px] font-black px-2 py-0.5 uppercase tracking-widest">
                    SELECTED
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                    <span className="font-mono text-[9px] font-black uppercase tracking-widest text-[#E5C158]">
                      {champ.league}
                    </span>
                    <span className="text-sm">{champ.trophyIcon}</span>
                  </div>

                  <div className="flex items-center gap-3 my-1">
                    <div className="w-9 h-9 bg-white/10 p-1 border border-[#C5A059]/40 shrink-0 flex items-center justify-center">
                      <img
                        src={champ.logoUrl}
                        alt={champ.team}
                        onError={handleLogoError}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="font-display italic font-black text-sm text-white uppercase leading-none">
                        {champ.team}
                      </h3>
                      <span className="font-mono text-[10px] font-bold text-amber-300">
                        {champ.record}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[9px] text-gray-400">
                  <span>COACH: <strong className="text-white">{champ.coach}</strong></span>
                  <ChevronRight className={`w-3.5 h-3.5 ${isSelected ? "text-[#E5C158]" : "text-gray-500"}`} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* SELECTED CHAMPION HUB & DETAILED INSPECTOR */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedChamp.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="bg-white border-2 border-black p-6 sm:p-10 shadow-none relative"
        >
          {/* Champion Hero Card Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-black/10 pb-6 mb-6 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-[#F2F0EA] border-2 border-black p-2 shrink-0 flex items-center justify-center">
                <img
                  src={selectedChamp.logoUrl}
                  alt={selectedChamp.team}
                  onError={handleLogoError}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="bg-black text-[#F2F0EA] font-mono text-[10px] font-black uppercase px-2.5 py-0.5 tracking-widest">
                    {selectedChamp.league} CHAMPIONS
                  </span>
                  <span className="bg-amber-100 text-amber-900 border border-amber-300 font-mono text-[10px] font-black uppercase px-2.5 py-0.5 tracking-widest">
                    {selectedChamp.record} RECORD
                  </span>
                </div>
                <h3 className="font-display italic font-black text-3xl sm:text-4xl text-[#1A1A1A] uppercase leading-none">
                  {selectedChamp.team}
                </h3>
                <div className="font-mono text-xs font-bold text-[#8b0000] mt-1.5 uppercase flex items-center gap-2">
                  <span>🏆 {selectedChamp.finalsScore}</span>
                  <span className="text-gray-400">•</span>
                  <span>HEAD COACH: <strong className="text-black">{selectedChamp.coach}</strong></span>
                </div>
              </div>
            </div>

            {/* View Sub-Tabs */}
            <div className="flex flex-wrap gap-2 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-black/10">
              <button
                onClick={() => setActiveTab("story")}
                className={`px-4 py-2 font-mono text-[10px] font-black uppercase tracking-wider border cursor-pointer transition-all ${
                  activeTab === "story"
                    ? "bg-black text-[#F2F0EA] border-black"
                    : "bg-white text-gray-700 border-black/20 hover:border-black"
                }`}
              >
                📰 Season Story
              </button>
              <button
                onClick={() => setActiveTab("bracket")}
                className={`px-4 py-2 font-mono text-[10px] font-black uppercase tracking-wider border cursor-pointer transition-all ${
                  activeTab === "bracket"
                    ? "bg-black text-[#F2F0EA] border-black shadow-sm"
                    : "bg-white text-gray-700 border-black/20 hover:border-black"
                }`}
              >
                🏆 Playoff Bracket
              </button>
              <button
                onClick={() => setActiveTab("schedule")}
                className={`px-4 py-2 font-mono text-[10px] font-black uppercase tracking-wider border cursor-pointer transition-all ${
                  activeTab === "schedule"
                    ? "bg-black text-[#F2F0EA] border-black"
                    : "bg-white text-gray-700 border-black/20 hover:border-black"
                }`}
              >
                🗓️ Schedule & Logs
              </button>
            </div>
          </div>

          {/* TAB 1: SEASON STORY & NARRATIVE */}
          {activeTab === "story" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-4 font-serif text-sm sm:text-base text-gray-800 leading-relaxed text-justify">
                {details.story.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Fast Facts Card */}
              <div className="lg:col-span-4 bg-[#F2F0EA] border border-black/20 p-5">
                <div className="border-b border-black/10 pb-2 mb-4 font-mono text-[10px] font-black uppercase tracking-widest text-[#1A1A1A] flex items-center justify-between">
                  <span>CHAMPIONSHIP SNAPSHOT</span>
                  <Trophy className="w-4 h-4 text-amber-600" />
                </div>

                <div className="space-y-3 font-mono text-[11px]">
                  <div className="bg-white p-3 border border-black/10">
                    <span className="text-gray-400 text-[9px] uppercase font-bold block">HEAD COACH</span>
                    <span className="font-black text-black text-sm">{selectedChamp.coach}</span>
                  </div>
                  <div className="bg-white p-3 border border-black/10">
                    <span className="text-gray-400 text-[9px] uppercase font-bold block">LEAGUE TITLE</span>
                    <span className="font-black text-[#8b0000] text-sm">{selectedChamp.highlight}</span>
                  </div>
                  <div className="bg-white p-3 border border-black/10">
                    <span className="text-gray-400 text-[9px] uppercase font-bold block">FINALS RESULT</span>
                    <span className="font-black text-black text-sm">{selectedChamp.finalsScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INTERACTIVE PLAYOFF BRACKET */}
          {activeTab === "bracket" && (
            <div className="space-y-4">
              <PlayoffBracket initialLeague={selectedChamp.league} />
            </div>
          )}

          {/* TAB 3: SCHEDULE & GAME LOGS */}
          {activeTab === "schedule" && (
            <div className="space-y-8">
              {/* Regular Season Table */}
              <div className="space-y-2">
                <div className="bg-black text-white px-4 py-2 font-mono text-xs font-black uppercase tracking-wider flex items-center justify-between">
                  <span>REGULAR SEASON SCHEDULE & RESULTS</span>
                  <span className="text-amber-300 text-[10px]">HEAD COACH: {selectedChamp.coach}</span>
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
                      {details.regularSeason.map((game, idx) => (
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
              <div className="space-y-2">
                <div className="bg-[#1A1A1A] text-white px-4 py-2 font-mono text-xs font-black uppercase tracking-wider flex items-center justify-between">
                  <span>POSTSEASON CHAMPIONSHIP RUN</span>
                  <span className="text-amber-300 text-[10px]">UNDEFEATED PLAYOFF SWEEP</span>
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
                        <th className="py-2.5 px-3 hidden sm:table-cell">HIGHLIGHT</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5 bg-white">
                      {details.postseason.map((game, idx) => (
                        <tr key={idx} className="hover:bg-amber-50/50 transition-colors">
                          <td className="py-3 px-3 font-black text-[#8b0000] uppercase text-[10px] whitespace-nowrap">{game.round}</td>
                          <td className="py-3 px-4 font-serif italic font-black text-black text-sm">{game.opponent}</td>
                          <td className="py-3 px-3 text-center text-gray-500 whitespace-nowrap">{game.date}</td>
                          <td className="py-3 px-3 text-center font-black text-black text-xs whitespace-nowrap">{game.score}</td>
                          <td className="py-3 px-2 text-center">
                            <span className="bg-amber-200 text-amber-900 font-mono font-black text-[10px] px-2 py-0.5 border border-amber-400">
                              {game.result}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-gray-600 text-[10px] font-semibold hidden sm:table-cell">{game.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </motion.div>
      </AnimatePresence>

    </section>
  );
}
