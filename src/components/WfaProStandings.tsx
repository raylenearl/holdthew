import React, { useState } from "react";
import { WFA_TEAMS, WFA_POSTSEASON_GAMES, WFA_PRO_STANDINGS_BY_REGION, WFA_DIV2_STANDINGS_BY_REGION } from "../data";
import { WfaTeam } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpDown, ChevronRight, RefreshCw, Layers, Sparkles, TrendingUp, Trophy, Shield } from "lucide-react";

export default function WfaProStandings() {
  const [teams, setTeams] = useState<WfaTeam[]>(WFA_TEAMS);
  const [sortBy, setSortBy] = useState<"rank" | "pointsFor" | "pointsAgainst" | "pointDiff">("rank");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [expandedTeamRank, setExpandedTeamRank] = useState<number | null>(null);
  
  // Tab control: "power", "pro_official", "d2_official", "postseason"
  const [activeTab, setActiveTab] = useState<"power" | "pro_official" | "d2_official" | "postseason">("power");

  const handleSort = (field: "rank" | "pointsFor" | "pointsAgainst" | "pointDiff") => {
    const isAsc = sortBy === field && sortOrder === "asc";
    const nextOrder = isAsc ? "desc" : "asc";
    
    setSortBy(field);
    setSortOrder(nextOrder);

    const sorted = [...teams].sort((a, b) => {
      let valA = a[field];
      let valB = b[field];

      if (valA < valB) return nextOrder === "asc" ? -1 : 1;
      if (valA > valB) return nextOrder === "asc" ? 1 : -1;
      return 0;
    });

    setTeams(sorted);
  };

  const toggleTeamExpansion = (rank: number) => {
    setExpandedTeamRank(prev => (prev === rank ? null : rank));
  };

  const handleLogoError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.style.display = "none";
  };

  return (
    <section id="wfa" className="bg-white border border-black/10 p-6 sm:p-10 mb-12 rounded-none">
      
      {/* Title */}
      <div className="border-b border-black/10 pb-6 mb-8 text-center">
        <div className="inline-block bg-black text-[#F2F0EA] font-mono text-[9px] uppercase tracking-[0.25em] font-black px-4 py-1 mb-3">
          OFFICIAL WFA LEAGUE CENTER
        </div>
        <h2 className="font-display text-3xl sm:text-5xl italic font-black text-[#1A1A1A] mt-2 leading-tight uppercase">
          2026 WFA Standings & Postseason
        </h2>
        <p className="font-mono text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest mt-2 max-w-xl mx-auto">
          Comprehensive Regional Standings & Power Rankings across WFA Pro and Division II
        </p>
      </div>

      {/* TABS SELECTOR */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
        {[
          { id: "power", label: "📊 WFA PRO POWER RANKINGS" },
          { id: "pro_official", label: "🏆 WFA PRO STANDINGS (BY REGION)" },
          { id: "d2_official", label: "🛡️ DIVISION II STANDINGS (BY REGION)" },
          { id: "postseason", label: "🏈 POSTSEASON RESULTS & TRACKER" },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-2.5 px-4 sm:px-6 font-mono text-[10px] sm:text-xs font-black uppercase tracking-wider transition-all cursor-pointer border ${
                isActive
                  ? "bg-black text-[#F2F0EA] border-black shadow-none"
                  : "bg-white text-gray-700 border-black/10 hover:border-black hover:bg-black/5"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {/* TAB 1: POWER RANKINGS */}
        {activeTab === "power" && (
          <motion.div
            key="power-rankings"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="flex flex-wrap justify-between items-center gap-4 border-b border-dashed border-black/10 pb-4">
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => handleSort("rank")}
                  className={`py-2 px-4 border text-[9px] font-mono uppercase tracking-wider rounded-none cursor-pointer transition-all flex items-center gap-1.5 ${
                    sortBy === "rank"
                      ? "bg-black text-[#F2F0EA] border-black font-bold"
                      : "border-black/10 hover:bg-black/5 text-[#1A1A1A]/80"
                  }`}
                >
                  Rank {sortBy === "rank" ? (sortOrder === "asc" ? "▲" : "▼") : ""}
                </button>

                <button
                  onClick={() => handleSort("pointsFor")}
                  className={`py-2 px-4 border text-[9px] font-mono uppercase tracking-wider rounded-none cursor-pointer transition-all flex items-center gap-1.5 ${
                    sortBy === "pointsFor"
                      ? "bg-black text-[#F2F0EA] border-black font-bold"
                      : "border-black/10 hover:bg-black/5 text-[#1A1A1A]/80"
                  }`}
                >
                  Points For {sortBy === "pointsFor" ? (sortOrder === "asc" ? "▲" : "▼") : ""}
                </button>
              </div>

              <span className="font-mono text-[9px] uppercase tracking-wider text-gray-400">
                Click any row for franchise breakdown
              </span>
            </div>

            <div className="border border-black/10 rounded-none overflow-hidden">
              {/* Headers row */}
              <div className="grid grid-cols-12 bg-[#F2F0EA]/60 text-center font-mono text-[9px] font-black uppercase py-3 border-b border-black/10 text-gray-700 tracking-widest">
                <div className="col-span-2 cursor-pointer select-none py-1 flex items-center justify-center gap-1" onClick={() => handleSort("rank")}>
                  RANK <ArrowUpDown className="w-3 h-3 text-gray-400" />
                </div>
                <div className="col-span-4 text-left pl-4 py-1">CONTENDER</div>
                <div className="col-span-2 cursor-pointer select-none py-1" onClick={() => handleSort("pointsFor")}>
                  PTS FOR
                </div>
                <div className="col-span-2 cursor-pointer select-none py-1" onClick={() => handleSort("pointsAgainst")}>
                  PTS AGST
                </div>
                <div className="col-span-2 cursor-pointer select-none py-1" onClick={() => handleSort("pointDiff")}>
                  DIFF
                </div>
              </div>

              {/* Competitor rows */}
              <div className="divide-y divide-black/10 bg-white">
                {teams.map((team) => {
                  const isExpanded = expandedTeamRank === team.rank;
                  return (
                    <div key={team.name} className="flex flex-col">
                      <div
                        onClick={() => toggleTeamExpansion(team.rank)}
                        className="grid grid-cols-12 text-center text-xs py-4 items-center hover:bg-[#F2F0EA]/10 cursor-pointer transition-all select-none"
                      >
                        <div className="col-span-2 font-mono font-black text-sm text-[#1A1A1A]">
                          #{team.rank}
                        </div>

                        <div className="col-span-4 text-left pl-4 flex items-center gap-3">
                          <img
                            src={team.logoUrl}
                            alt=""
                            className="w-6 h-6 object-contain filter grayscale"
                            onError={handleLogoError}
                          />
                          <div>
                            <div className="font-serif italic font-black text-[#1A1A1A] text-[13px] leading-tight">
                              {team.name}
                            </div>
                            <div className="font-mono text-[8px] text-[#8b0000] font-black uppercase tracking-widest mt-0.5">
                              {team.record}
                            </div>
                          </div>
                        </div>

                        <div className="col-span-2 font-mono text-xs font-black text-[#1A1A1A]">
                          {team.pointsFor}
                        </div>

                        <div className="col-span-2 font-mono text-xs font-bold text-gray-400">
                          {team.pointsAgainst}
                        </div>

                        <div className={`col-span-2 font-mono text-xs font-black ${team.pointDiff > 0 ? "text-green-600" : "text-[#8b0000]"}`}>
                          +{team.pointDiff}
                        </div>
                      </div>

                      {/* EXPANDABLE COLLAPSED DESCRIPTION BLOCK */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.18 }}
                            className="bg-[#F2F0EA]/20 border-t border-black/10 p-6 font-sans text-xs sm:text-sm text-gray-700 border-b border-black/5"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              <div className="md:col-span-2">
                                <h4 className="font-mono font-black text-[#1A1A1A] text-[9px] uppercase tracking-widest mb-2 flex items-center gap-1.5 text-[#8b0000]">
                                  <Sparkles className="w-3.5 h-3.5" />
                                  <span>CONTENDER BRIEF SYNOPSIS</span>
                                </h4>
                                <p className="font-serif text-sm italic text-gray-700 leading-relaxed text-justify mb-4">
                                  {team.narrative}
                                </p>
                                <div className="bg-white border border-black/10 p-3.5 rounded-none font-mono text-[9px] text-gray-500 uppercase tracking-wider leading-relaxed">
                                  <strong>KEY METRICS HIGHLIGHTS:</strong> {team.details}
                                </div>
                              </div>

                              <div className="bg-white p-4 rounded-none border border-black/10 flex flex-col justify-between">
                                <div>
                                  <div className="text-[8px] font-mono uppercase bg-[#1A1A1A] text-[#F2F0EA] font-black px-2 py-0.5 inline-block rounded-none tracking-widest mb-3">
                                    TACTICAL ANGLE
                                  </div>
                                  <p className="font-serif italic text-xs leading-relaxed text-gray-700">
                                    {team.statsSummary}
                                  </p>
                                </div>

                                <div className="mt-4 pt-3 border-t border-dashed border-black/15 text-[8px] font-mono uppercase tracking-widest text-gray-400">
                                  <span>NEXT MATCH:</span> <br />
                                  <span className="text-[#8b0000] font-black block mt-1">{team.nextMatch}</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: WFA PRO REGIONAL STANDINGS */}
        {activeTab === "pro_official" && (
          <motion.div
            key="pro-official"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-10"
          >
            {WFA_PRO_STANDINGS_BY_REGION.map((region) => (
              <div key={region.regionName} className="space-y-3">
                <div className="bg-black text-white px-4 py-2 font-mono text-xs font-black uppercase tracking-wider flex items-center justify-between">
                  <span>{region.regionName}</span>
                  <span className="text-amber-300 text-[10px]">WFA PRO</span>
                </div>

                <div className="overflow-x-auto border border-black/10">
                  <table className="w-full text-left border-collapse font-mono text-[11px]">
                    <thead>
                      <tr className="bg-[#F2F0EA] border-b border-black/10 uppercase text-[9px] font-black text-gray-600 tracking-wider">
                        <th className="py-2.5 px-3">#</th>
                        <th className="py-2.5 px-4 font-serif italic text-xs text-black">Team</th>
                        <th className="py-2.5 px-2 text-center">W</th>
                        <th className="py-2.5 px-2 text-center">L</th>
                        <th className="py-2.5 px-2 text-center">T</th>
                        <th className="py-2.5 px-2 text-center">PCT</th>
                        <th className="py-2.5 px-2 text-center">PF</th>
                        <th className="py-2.5 px-2 text-center">PA</th>
                        <th className="py-2.5 px-2 text-center hidden sm:table-cell">HOME</th>
                        <th className="py-2.5 px-2 text-center hidden sm:table-cell">ROAD</th>
                        <th className="py-2.5 px-2 text-center hidden md:table-cell">CONF</th>
                        <th className="py-2.5 px-2 text-center hidden md:table-cell">STRK</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5 bg-white">
                      {region.teams.map((t) => (
                        <tr key={t.team} className="hover:bg-black/5 transition-colors">
                          <td className="py-3 px-3 font-bold text-gray-400">{t.rank}</td>
                          <td className="py-3 px-4 font-serif italic font-black text-black text-sm">{t.team}</td>
                          <td className="py-3 px-2 text-center font-bold">{t.w}</td>
                          <td className="py-3 px-2 text-center text-gray-500">{t.l}</td>
                          <td className="py-3 px-2 text-center text-gray-400">{t.t}</td>
                          <td className="py-3 px-2 text-center font-bold text-[#8b0000]">{t.pct}</td>
                          <td className="py-3 px-2 text-center font-bold">{t.pf}</td>
                          <td className="py-3 px-2 text-center text-gray-500">{t.pa}</td>
                          <td className="py-3 px-2 text-center text-gray-600 hidden sm:table-cell">{t.home}</td>
                          <td className="py-3 px-2 text-center text-gray-600 hidden sm:table-cell">{t.road}</td>
                          <td className="py-3 px-2 text-center text-gray-600 hidden md:table-cell">{t.conf}</td>
                          <td className="py-3 px-2 text-center font-bold text-green-700 hidden md:table-cell">{t.streak}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* TAB 3: DIVISION II REGIONAL STANDINGS */}
        {activeTab === "d2_official" && (
          <motion.div
            key="d2-official"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-10"
          >
            {WFA_DIV2_STANDINGS_BY_REGION.map((region) => (
              <div key={region.regionName} className="space-y-3">
                <div className="bg-[#1A1A1A] text-[#F2F0EA] px-4 py-2 font-mono text-xs font-black uppercase tracking-wider flex items-center justify-between border-l-4 border-amber-400">
                  <span>{region.regionName}</span>
                  <span className="text-amber-300 text-[10px]">DIVISION II</span>
                </div>

                <div className="overflow-x-auto border border-black/10">
                  <table className="w-full text-left border-collapse font-mono text-[11px]">
                    <thead>
                      <tr className="bg-[#F2F0EA] border-b border-black/10 uppercase text-[9px] font-black text-gray-600 tracking-wider">
                        <th className="py-2.5 px-3">#</th>
                        <th className="py-2.5 px-4 font-serif italic text-xs text-black">Team</th>
                        <th className="py-2.5 px-2 text-center">W</th>
                        <th className="py-2.5 px-2 text-center">L</th>
                        <th className="py-2.5 px-2 text-center">T</th>
                        <th className="py-2.5 px-2 text-center">PCT</th>
                        <th className="py-2.5 px-2 text-center">PF</th>
                        <th className="py-2.5 px-2 text-center">PA</th>
                        <th className="py-2.5 px-2 text-center hidden sm:table-cell">HOME</th>
                        <th className="py-2.5 px-2 text-center hidden sm:table-cell">ROAD</th>
                        <th className="py-2.5 px-2 text-center hidden md:table-cell">CONF</th>
                        <th className="py-2.5 px-2 text-center hidden md:table-cell">STRK</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5 bg-white">
                      {region.teams.map((t) => (
                        <tr key={t.team} className="hover:bg-black/5 transition-colors">
                          <td className="py-3 px-3 font-bold text-gray-400">{t.rank}</td>
                          <td className="py-3 px-4 font-serif italic font-black text-black text-sm">{t.team}</td>
                          <td className="py-3 px-2 text-center font-bold">{t.w}</td>
                          <td className="py-3 px-2 text-center text-gray-500">{t.l}</td>
                          <td className="py-3 px-2 text-center text-gray-400">{t.t}</td>
                          <td className="py-3 px-2 text-center font-bold text-[#8b0000]">{t.pct}</td>
                          <td className="py-3 px-2 text-center font-bold">{t.pf}</td>
                          <td className="py-3 px-2 text-center text-gray-500">{t.pa}</td>
                          <td className="py-3 px-2 text-center text-gray-600 hidden sm:table-cell">{t.home}</td>
                          <td className="py-3 px-2 text-center text-gray-600 hidden sm:table-cell">{t.road}</td>
                          <td className="py-3 px-2 text-center text-gray-600 hidden md:table-cell">{t.conf}</td>
                          <td className="py-3 px-2 text-center font-bold text-green-700 hidden md:table-cell">{t.streak}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* TAB 4: POSTSEASON TRACKER */}
        {activeTab === "postseason" && (
          <motion.div
            key="postseason-tracker"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              
              {/* Week 1 Results */}
              <div className="space-y-6">
                <div className="border-b border-black/10 pb-3">
                  <h3 className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-[#8b0000]">
                    🏈 POSTSEASON WEEK 1: SEMIFINALS (JUNE 27)
                  </h3>
                  <p className="font-serif italic text-xs text-gray-500 mt-1">Official Final Scores & Results</p>
                </div>

                <div className="space-y-4">
                  {WFA_POSTSEASON_GAMES.filter(g => g.week === "Week 1").map((game) => {
                    const isWinner1 = game.score1 !== undefined && game.score2 !== undefined && game.score1 > game.score2;
                    const isWinner2 = game.score1 !== undefined && game.score2 !== undefined && game.score2 > game.score1;
                    return (
                      <div key={game.id} className="bg-white border border-black/10 p-5 rounded-none flex flex-col justify-between hover:border-black/30 transition-all">
                        <div className="flex justify-between items-center border-b border-black/5 pb-2.5 mb-3.5 text-[9px] font-mono uppercase text-gray-400">
                          <span className="font-black text-black">{game.gameLabel}</span>
                          <span className="font-bold">{game.date}</span>
                        </div>

                        <div className="space-y-2.5">
                          <div className="flex justify-between items-center">
                            <span className={`font-serif italic text-[13px] ${isWinner1 ? "font-black text-black" : "text-gray-400"}`}>
                              {game.team1} {isWinner1 && "🏆"}
                            </span>
                            <span className={`font-mono text-xs font-black ${isWinner1 ? "text-black" : "text-gray-400"}`}>
                              {game.score1}
                            </span>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className={`font-serif italic text-[13px] ${isWinner2 ? "font-black text-black" : "text-gray-400"}`}>
                              {game.team2} {isWinner2 && "🏆"}
                            </span>
                            <span className={`font-mono text-xs font-black ${isWinner2 ? "text-black" : "text-gray-400"}`}>
                              {game.score2}
                            </span>
                          </div>
                        </div>

                        <div className="mt-3.5 pt-2 border-t border-dashed border-black/10 text-[8px] font-mono uppercase text-right text-green-600 font-black">
                          {game.status} OFFICIAL
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Week 2 Results & Finals */}
              <div className="space-y-6">
                <div className="border-b border-black/10 pb-3">
                  <h3 className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-[#8b0000]">
                    🏆 POSTSEASON WEEK 2 & NATIONAL CHAMPIONSHIP
                  </h3>
                  <p className="font-serif italic text-xs text-gray-500 mt-1">Conference Finals & Canton Championship</p>
                </div>

                <div className="space-y-4">
                  {WFA_POSTSEASON_GAMES.filter(g => g.week === "Week 2" || g.week === "National Title").map((game) => {
                    const isWinner1 = game.score1 !== undefined && game.score2 !== undefined && game.score1 > game.score2;
                    const isWinner2 = game.score1 !== undefined && game.score2 !== undefined && game.score2 > game.score1;
                    return (
                      <div key={game.id} className="bg-[#F2F0EA]/30 border-2 border-black p-5 rounded-none flex flex-col justify-between hover:border-black transition-all">
                        <div className="flex justify-between items-center border-b border-black/10 pb-2.5 mb-3.5 text-[9px] font-mono uppercase text-[#8b0000] font-black">
                          <span>{game.gameLabel}</span>
                          <span>{game.date}</span>
                        </div>

                        <div className="space-y-2.5">
                          <div className="flex justify-between items-center">
                            <span className={`font-serif italic text-[14px] ${isWinner1 ? "font-black text-black" : "text-gray-500"}`}>
                              {game.team1} {isWinner1 && "🏆"}
                            </span>
                            <span className={`font-mono text-sm font-black ${isWinner1 ? "text-black" : "text-gray-400"}`}>
                              {game.score1}
                            </span>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className={`font-serif italic text-[14px] ${isWinner2 ? "font-black text-black" : "text-gray-500"}`}>
                              {game.team2} {isWinner2 && "🏆"}
                            </span>
                            <span className={`font-mono text-sm font-black ${isWinner2 ? "text-black" : "text-gray-400"}`}>
                              {game.score2}
                            </span>
                          </div>
                        </div>

                        <div className="mt-3.5 pt-2.5 border-t border-dashed border-black/10 text-[8px] font-mono uppercase text-center bg-black text-[#F2F0EA] py-1 font-black tracking-widest">
                          {game.status} OFFICIAL
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 pt-4 border-t border-black/10 text-[9px] font-mono text-gray-400 uppercase tracking-widest flex flex-wrap justify-between items-center gap-4">
        <span>* WFA Official Standings and Postseason data sourced directly from official WFA documents.</span>
      </div>
    </section>
  );
}
