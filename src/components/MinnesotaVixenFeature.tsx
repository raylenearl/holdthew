import React from "react";
import { Trophy, Star, Shield, Award, Sparkles, Zap, Clock, CheckCircle2, Flame } from "lucide-react";
import { motion } from "motion/react";

export default function MinnesotaVixenFeature() {
  return (
    <section className="bg-white border-2 border-black p-6 sm:p-10 mb-12 rounded-none shadow-sm relative overflow-hidden">
      {/* Top Banner Accent */}
      <div className="bg-[#8b0000] text-white font-mono text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] py-2 px-4 -mx-6 sm:-mx-10 -mt-6 sm:-mt-10 mb-8 flex items-center justify-between border-b border-black">
        <span className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-300" />
          <span>WFA PRO CHAMPIONSHIP SPECIAL REPORT</span>
        </span>
        <span className="hidden sm:inline font-bold text-amber-200">CANTON, OHIO • HALL OF FAME GROUNDS</span>
      </div>

      {/* Main Headline & Lead Header */}
      <div className="border-b border-black/10 pb-6 mb-8 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] font-black uppercase tracking-widest text-[#8b0000] bg-red-50 border border-red-200 px-3 py-1 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>HISTORIC 1ST NATIONAL TITLE (EST. 1999)</span>
        </div>

        <h2 className="font-display italic font-black text-3xl sm:text-4xl md:text-5xl text-[#1A1A1A] uppercase tracking-tight leading-none mb-4">
          Minnesota Vixen Snap Title Drought with 42-14 Championship Triumph in Canton
        </h2>

        <p className="font-serif text-gray-700 text-base sm:text-lg leading-relaxed max-w-4xl text-justify sm:text-left">
          After 27 years of continuous competition as the nation's longest-running women's tackle football organization, the Minnesota Vixen earned their long-awaited crown, dominating the Pittsburgh Passion 42-14 at Tom Benson Hall of Fame Stadium.
        </p>

        <div className="mt-4 pt-4 border-t border-dashed border-black/10 flex flex-wrap items-center justify-between font-mono text-[10px] uppercase text-gray-500 gap-2">
          <span>By Hold The W Editorial Staff • Published Postseason Recap</span>
          <span className="font-bold text-black">Final Score: MIN 42, PIT 14</span>
        </div>
      </div>

      {/* Scoreboard & MVP Callout Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        
        {/* Game Box Score Card */}
        <div className="lg:col-span-5 bg-[#F2F0EA] border border-black/10 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-black/10 pb-2 mb-4 font-mono text-[10px] uppercase font-bold text-gray-600">
              <span>WFA PRO NATIONAL FINALS</span>
              <span className="text-[#8b0000]">OFFICIAL FINAL</span>
            </div>

            {/* Team Rows */}
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-white p-3 border border-black/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#8b0000] text-white flex items-center justify-center font-mono font-black text-xs">
                    MIN
                  </div>
                  <div>
                    <h4 className="font-display font-black text-base italic uppercase">MINNESOTA VIXEN</h4>
                    <span className="font-mono text-[9px] text-gray-500">AMERICAN CONF. CHAMPION (8-1)</span>
                  </div>
                </div>
                <span className="font-mono font-black text-3xl text-black">42</span>
              </div>

              <div className="flex justify-between items-center bg-white p-3 border border-black/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-black text-white flex items-center justify-center font-mono font-black text-xs">
                    PIT
                  </div>
                  <div>
                    <h4 className="font-display font-black text-base italic uppercase text-gray-700">PITTSBURGH PASSION</h4>
                    <span className="font-mono text-[9px] text-gray-500">NATIONAL CONF. CHAMPION (6-3)</span>
                  </div>
                </div>
                <span className="font-mono font-black text-3xl text-gray-500">14</span>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="mt-6 pt-4 border-t border-black/10 grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
            <div className="bg-white p-2 border border-black/5">
              <span className="block text-gray-400 text-[8px]">TOTAL PPG</span>
              <span className="font-black text-black">43.7</span>
            </div>
            <div className="bg-white p-2 border border-black/5">
              <span className="block text-gray-400 text-[8px]">1ST HALF ACC.</span>
              <span className="font-black text-[#8b0000]">11/11 PASS</span>
            </div>
            <div className="bg-white p-2 border border-black/5">
              <span className="block text-gray-400 text-[8px]">TAKEAWAYS</span>
              <span className="font-black text-black">5 FORCED</span>
            </div>
          </div>
        </div>

        {/* Game MVP Showcase */}
        <div className="lg:col-span-7 bg-black text-white p-6 sm:p-8 flex flex-col justify-between border-2 border-amber-400/60 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-amber-400 text-black font-mono text-[9px] font-black px-3 py-1 uppercase tracking-widest">
            FINALS MVP
          </div>

          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] text-amber-300 font-bold uppercase tracking-widest mb-2">
              <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
              <span>MOST VALUABLE PLAYER PERFORMANCE</span>
            </div>

            <h3 className="font-display italic font-black text-2xl sm:text-3xl text-white uppercase mb-2">
              Erin Kelley — Quarterback
            </h3>

            <p className="font-serif text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
              In her fifth season steering the Vixen attack under center, Kelley executed a flawless championship passing performance. She opened the title game 11-for-11 passing in the first half alone, throwing two touchdown passes and orchestrating a 35-7 halftime lead that put the title out of reach early.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-white/20 font-mono text-[10px] uppercase">
            <div className="bg-white/10 p-2.5">
              <span className="block text-gray-400 text-[8px]">1ST HALF PASSING</span>
              <span className="font-bold text-amber-300 text-sm">11 FOR 11</span>
            </div>
            <div className="bg-white/10 p-2.5">
              <span className="block text-gray-400 text-[8px]">TOUCHDOWN PASSES</span>
              <span className="font-bold text-white text-sm">2 TD PASSES</span>
            </div>
            <div className="bg-white/10 p-2.5 col-span-2 sm:col-span-1">
              <span className="block text-gray-400 text-[8px]">FRANCHISE TENURE</span>
              <span className="font-bold text-amber-300 text-sm">5TH YR STARTER</span>
            </div>
          </div>
        </div>

      </div>

      {/* Narrative Narrative Body */}
      <div className="space-y-6 font-serif text-gray-800 text-sm sm:text-base leading-relaxed text-justify sm:text-left">
        
        {/* Section 1 */}
        <div className="bg-[#F2F0EA]/30 p-6 border-l-4 border-[#8b0000]">
          <h3 className="font-display font-black italic text-lg text-black uppercase mb-2">
            1. Erasing Decades of Championship Heartbreak
          </h3>
          <p>
            Having taken the field continually since 1999, the Minnesota Vixen stand as the longest continuously active franchise in women's tackle football history. Prior to Saturday's crowning achievement in Canton, the team held an agonizing 0-4 record in league title games—a narrative that had shadowed the program through previous final appearances in 2016, 2018, 2021, and 2022. By decisively capturing the 2026 WFA Pro crown, Minnesota put an end to its championship drought and etched its name alongside the sport's greatest champions.
          </p>
        </div>

        {/* Section 2 */}
        <div>
          <h3 className="font-display font-black italic text-lg text-black uppercase mb-2">
            2. High-Octane First-Half Onslaught
          </h3>
          <p>
            The championship showdown opened explosively for Minnesota. A fumble recovery on Pittsburgh's opening possession just 36 seconds into the contest set the tone, paving the way for Tiff Wright's 1-yard touchdown plunge minutes later. The Vixen doubled their cushion when Erin Kelley threw a 1-yard scoring strike to Edy Halverson. Early in the second quarter, wide receiver Jackie Radford delivered one of the postseason's signature highlights, taking a handoff on an end-around sweep and leaping over the goal line for a 16-yard touchdown run to extend the cushion to 21-0.
          </p>
        </div>

        {/* Section 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
          <div className="bg-white border border-black/10 p-5 rounded-none">
            <h4 className="font-mono text-[10px] font-black uppercase text-[#8b0000] mb-2 tracking-wider flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-[#8b0000]" />
              <span>DEFENSIVE SHOWCASE: 5 TAKEAWAYS</span>
            </h4>
            <p className="font-serif text-xs text-gray-700 leading-relaxed">
              Minnesota's defense dominated the Pittsburgh attack throughout the evening, forcing five total turnovers (four interceptions and one fumble recovery). Linebacker Paige Condie spearheaded the effort with two second-quarter interceptions—including a thrilling 50-yard pick-six return for a touchdown. Safety Britt Peterson added a crucial pick late in the half.
            </p>
          </div>

          <div className="bg-white border border-black/10 p-5 rounded-none">
            <h4 className="font-mono text-[10px] font-black uppercase text-[#8b0000] mb-2 tracking-wider flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-[#8b0000]" />
              <span>THE PATH TO CANTON</span>
            </h4>
            <p className="font-serif text-xs text-gray-700 leading-relaxed">
              After a strong 5-1 regular season, Minnesota's postseason run was a test of perseverance. The Vixen first avenged their sole regular-season loss by knocking off the two-time defending champion St. Louis Slam 37-16 in Round 1, before edging the Salt Lake Wildcats 23-20 on a dramatic last-second field goal in the conference championship.
            </p>
          </div>
        </div>

        {/* Section 4 */}
        <p>
          Tiff Wright tacked on her second rushing touchdown of the night in the third quarter to push the margin to 42-7, sealing a commanding performance. Under the direction of Head Coach Connor Lewis, the Vixen maintained their relentless tempo until the final whistle, cementing a storybook 8-1 championship season.
        </p>

      </div>

      {/* Footer Callout */}
      <div className="mt-8 pt-6 border-t border-black/10 flex flex-wrap items-center justify-between text-[10px] font-mono uppercase text-gray-500 gap-4">
        <span>HOLD THE W ISSUE #29 • WFA PRO POSTSEASON WRAP-UP</span>
        <span className="font-black text-black bg-[#F2F0EA] border border-black/10 px-3 py-1">
          MINNESOTA VIXEN: 2026 WFA PRO CHAMPIONS 👑
        </span>
      </div>
    </section>
  );
}
