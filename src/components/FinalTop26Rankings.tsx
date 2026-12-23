import React, { useState } from "react";
import { FINAL_2026_TOP_26_TEAMS } from "../data";
import { Search, Filter } from "lucide-react";

export default function FinalTop26Rankings() {
  const [selectedLeague, setSelectedLeague] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredTeams = FINAL_2026_TOP_26_TEAMS.filter((team) => {
    const matchesLeague = selectedLeague === "ALL" || team.league === selectedLeague;
    const matchesSearch =
      team.team.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.headCoach.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.finish.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.conferenceOrRegion.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLeague && matchesSearch;
  });

  const getLeagueBadgeStyle = (league: string) => {
    switch (league) {
      case "WNFC":
        return "bg-black text-[#E5C158] border-[#E5C158]";
      case "WFA PRO":
        return "bg-[#8b0000] text-white border-amber-300";
      case "WFA D2":
        return "bg-blue-900 text-blue-100 border-blue-400";
      case "AWFL":
        return "bg-emerald-900 text-emerald-100 border-emerald-400";
      default:
        return "bg-gray-800 text-white border-gray-600";
    }
  };

  const handleLogoError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.style.display = "none";
  };

  return (
    <section id="rankings" className="bg-[#F2F0EA] border-2 border-black p-6 sm:p-10 mb-12 rounded-none scroll-mt-24 shadow-none">
      {/* SECTION HEADER */}
      <div className="border-b-2 border-black pb-6 mb-8 text-center relative">
        <div className="inline-block bg-black text-[#F2F0EA] font-mono text-[9px] uppercase tracking-[0.25em] font-black px-4 py-1 mb-3">
          OFFICIAL 2026 CROSS-LEAGUE CONSENSUS
        </div>

        <h2 className="font-display italic text-3xl sm:text-5xl font-black text-[#1A1A1A] uppercase tracking-tight leading-tight">
          Final 2026 Women's Football Rankings
        </h2>

        <p className="font-mono text-[10px] sm:text-xs text-gray-600 uppercase tracking-widest mt-2 max-w-2xl mx-auto">
          Top 10 cross-league team rankings combining champions and premier performers across WNFC, WFA Pro, WFA D2, and AWFL
        </p>
      </div>

      {/* FILTER STRIP & SEARCH */}
      <div className="bg-white border border-black p-4 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* LEAGUE FILTER BUTTONS */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          <span className="font-mono text-[10px] font-black uppercase text-gray-500 mr-2 flex items-center gap-1">
            <Filter className="w-3 h-3" /> LEAGUE:
          </span>
          {["ALL", "WNFC", "WFA PRO", "WFA D2", "AWFL"].map((lg) => (
            <button
              key={lg}
              onClick={() => setSelectedLeague(lg)}
              className={`px-3 py-1 font-mono text-[10px] font-black uppercase tracking-wider border cursor-pointer transition-all ${
                selectedLeague === lg
                  ? "bg-black text-[#F2F0EA] border-black shadow-sm"
                  : "bg-white text-gray-700 border-black/20 hover:border-black"
              }`}
            >
              {lg}
            </button>
          ))}
        </div>

        {/* SEARCH INPUT */}
        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search team, coach, finish..."
            className="w-full bg-[#F2F0EA] border border-black/20 pl-9 pr-3 py-1.5 font-mono text-xs text-black placeholder:text-gray-400 focus:outline-none focus:border-black"
          />
        </div>
      </div>

      {/* TOP 4 CHAMPIONS DISPLAY BANNER */}
      {selectedLeague === "ALL" && !searchQuery && (
        <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {FINAL_2026_TOP_26_TEAMS.slice(0, 4).map((champ) => (
            <div key={champ.rank} className="bg-black text-white p-4 border-2 border-[#C5A059] relative overflow-hidden">
              <div className="flex justify-between items-center border-b border-white/20 pb-2 mb-2 font-mono text-[9px] text-[#E5C158] font-black">
                <span>RANK #{champ.rank}</span>
                <span>{champ.league} CHAMPION</span>
              </div>
              <h3 className="font-display italic font-black text-lg text-white uppercase leading-tight">
                {champ.team}
              </h3>
              <p className="font-mono text-xs font-black text-amber-300 mt-1">{champ.record} ({champ.finish})</p>
              <div className="mt-2 text-[9px] font-mono text-gray-400 uppercase">COACH: {champ.headCoach}</div>
            </div>
          ))}
        </div>
      )}

      {/* RANKINGS TABLE */}
      <div className="bg-white border-2 border-black overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-[11px]">
            <thead>
              <tr className="bg-black text-[#F2F0EA] uppercase text-[9px] font-black tracking-widest border-b border-black">
                <th className="py-3 px-3 text-center">RANK</th>
                <th className="py-3 px-4 font-serif italic text-xs text-amber-200">TEAM</th>
                <th className="py-3 px-3 text-center">LEAGUE</th>
                <th className="py-3 px-3 text-center">RECORD</th>
                <th className="py-3 px-4">2026 POSTSEASON FINISH</th>
                <th className="py-3 px-3">HEAD COACH</th>
                <th className="py-3 px-3">REGION / CONF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {filteredTeams.map((team) => (
                <tr
                  key={team.rank}
                  className={`hover:bg-amber-50/60 transition-colors ${
                    team.rank <= 4 ? "bg-amber-50/30" : ""
                  }`}
                >
                  {/* RANK */}
                  <td className="py-3 px-3 text-center font-black">
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 font-black text-xs ${
                        team.rank === 1
                          ? "bg-[#C5A059] text-black border border-black"
                          : team.rank <= 4
                          ? "bg-black text-amber-300"
                          : "bg-gray-100 text-gray-800 border border-black/10"
                      }`}
                    >
                      #{team.rank}
                    </span>
                  </td>

                  {/* TEAM NAME & LOGO */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      {team.logoUrl && (
                        <div className="w-7 h-7 bg-white p-0.5 border border-black/10 shrink-0 flex items-center justify-center">
                          <img
                            src={team.logoUrl}
                            alt={team.team}
                            onError={handleLogoError}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                      )}
                      <div>
                        <span className="font-serif italic font-black text-sm text-black uppercase block leading-tight">
                          {team.team}
                        </span>
                        {team.badge && (
                          <span className="inline-block bg-amber-100 text-amber-900 border border-amber-300 font-mono text-[8px] font-black uppercase px-1.5 py-0.2 mt-0.5">
                            {team.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* LEAGUE */}
                  <td className="py-3 px-3 text-center">
                    <span
                      className={`font-mono text-[9px] font-black px-2 py-0.5 border uppercase tracking-wider inline-block ${getLeagueBadgeStyle(
                        team.league
                      )}`}
                    >
                      {team.league}
                    </span>
                  </td>

                  {/* RECORD */}
                  <td className="py-3 px-3 text-center font-black text-black text-xs">
                    {team.record}
                  </td>

                  {/* FINISH */}
                  <td className="py-3 px-4">
                    <span
                      className={`font-bold text-xs ${
                        team.rank <= 4 ? "text-[#8b0000] font-black" : "text-gray-800"
                      }`}
                    >
                      {team.finish}
                    </span>
                  </td>

                  {/* COACH */}
                  <td className="py-3 px-3 text-gray-700 font-bold">
                    {team.headCoach}
                  </td>

                  {/* REGION / CONF */}
                  <td className="py-3 px-3 text-gray-500 text-[10px]">
                    {team.conferenceOrRegion}
                  </td>
                </tr>
              ))}
              {filteredTeams.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 px-4 text-center text-gray-500 font-mono text-xs uppercase tracking-wider">
                    No ranked teams match "{searchQuery}" in {selectedLeague}.{" "}
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedLeague("ALL");
                      }}
                      className="ml-2 underline text-black font-black cursor-pointer"
                    >
                      Reset
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 text-center font-mono text-[10px] text-gray-500 uppercase tracking-widest">
        Showing {filteredTeams.length} of 10 Teams across WNFC, WFA PRO, WFA D2, and AWFL
      </div>
    </section>
  );
}
