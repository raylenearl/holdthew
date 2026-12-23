import React, { useState, useEffect } from "react";
import { PlayoffGame } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Award, ChevronRight, Trophy, Shield } from "lucide-react";

interface PlayoffBracketProps {
  initialLeague?: string;
}

// Multi-league bracket data structures
const ALL_LEAGUE_BRACKETS: Record<string, {
  name: string;
  badge: string;
  trophyTitle: string;
  location: string;
  semifinals: PlayoffGame[];
  championships: PlayoffGame[];
  finalGame: PlayoffGame;
}> = {
  WNFC: {
    name: "WNFC IX CUP PLAYOFF BRACKET",
    badge: "WNFC IX CUP",
    trophyTitle: "IX CUP CHAMPIONS: TEXAS ELITE SPARTANS (34 - 14)",
    location: "Frisco, TX",
    semifinals: [
      {
        id: "wnfc-semi-1",
        round: "Eastern Semifinal",
        conference: "Eastern",
        team1: { name: "Texas Elite Spartans", logoUrl: "https://www.hostedlogos.com/football/wnfc/EliteSpartans_logo_large.png", seed: 1, conference: "Eastern" },
        team2: { name: "Atlanta Truth", logoUrl: "https://www.hostedlogos.com/football/wnfc/Truth_logo_large.png", seed: 4, conference: "Eastern" },
        score1: 28,
        score2: 6,
        winner: "Texas Elite Spartans",
        date: "June 4, 2026",
        recapTitle: "Spartans Overwhelm Truth Behind Dominant Trench Warfare",
        recapSubtitle: "Texas front seven controls line of scrimmage in opening round",
        recapText: "The defending IX Cup champion Texas Elite Spartans wasted no time reminding the league why they're the team to beat, dominating Atlanta 28-6. The Spartans jumped out to an early lead behind star running back Tara 'Turbo' Thomas, who sliced through the Atlanta defense on a shifty touchdown run."
      },
      {
        id: "wnfc-semi-2",
        round: "Eastern Semifinal",
        conference: "Eastern",
        team1: { name: "Washington Prodigy", logoUrl: "https://www.hostedlogos.com/football/wnfc/Prodigy_logo_large.png", seed: 2, conference: "Eastern" },
        team2: { name: "Mississippi Panthers", logoUrl: "https://www.hostedlogos.com/football/wnfc/Panthers_logo_large.png", seed: 3, conference: "Eastern" },
        score1: 14,
        score2: 13,
        winner: "Washington Prodigy",
        date: "June 4, 2026",
        recapTitle: "Prodigy Snaps Forward in One-Point Nailbiter",
        recapSubtitle: "Washington holds off late Panthers touchdown surge",
        recapText: "In a spectacular defensive trade-off, the Washington Prodigy held off a late fourth-quarter rally by the Mississippi Panthers to secure a 14-13 victory and advance to the Eastern Conference Championship."
      },
      {
        id: "wnfc-semi-3",
        round: "Western Semifinal",
        conference: "Western",
        team1: { name: "San Diego Rebellion", logoUrl: "https://www.hostedlogos.com/football/wnfc/Rebellion_logo_large.png", seed: 1, conference: "Western" },
        team2: { name: "LA Legends", logoUrl: "https://www.hostedlogos.com/football/wnfc/Legends_logo_large.png", seed: 4, conference: "Western" },
        score1: 30,
        score2: 0,
        winner: "San Diego Rebellion",
        date: "June 5, 2026",
        recapTitle: "Rebellion Dominates in Shutout Statement Victory",
        recapSubtitle: "San Diego defense suffocates Legends' offensive gameplan",
        recapText: "San Diego announced itself as a championship contender with a devastating shutout victory over the Los Angeles Legends. The Rebellion's defense was suffocating from the opening whistle, forcing multiple takeaways."
      },
      {
        id: "wnfc-semi-4",
        round: "Western Semifinal",
        conference: "Western",
        team1: { name: "Utah Falconz", logoUrl: "https://www.hostedlogos.com/football/wnfc/Falconz_logo_large.png", seed: 2, conference: "Western" },
        team2: { name: "Kansas City Glory", logoUrl: "https://www.hostedlogos.com/football/wnfc/Glory_logo_large.png", seed: 3, conference: "Western" },
        score1: 22,
        score2: 19,
        winner: "Utah Falconz",
        date: "June 5, 2026",
        recapTitle: "Falconz Outlast Glory in High-Scoring Drama",
        recapSubtitle: "Triple option offense powers Utah to Western Championship",
        recapText: "The Utah Falconz leaned heavily on their signature physical running scheme and a crucial fourth-quarter interception to outlast the Kansas City Glory 22-19."
      }
    ],
    championships: [
      {
        id: "wnfc-conf-1",
        round: "Eastern Championship",
        conference: "Eastern",
        team1: { name: "Texas Elite Spartans", logoUrl: "https://www.hostedlogos.com/football/wnfc/EliteSpartans_logo_large.png", seed: 1, conference: "Eastern" },
        team2: { name: "Washington Prodigy", logoUrl: "https://www.hostedlogos.com/football/wnfc/Prodigy_logo_large.png", seed: 2, conference: "Eastern" },
        score1: 33,
        score2: 6,
        winner: "Texas Elite Spartans",
        date: "June 6, 2026",
        recapTitle: "Spartans Dominate Prodigy in Eastern Title Clash",
        recapSubtitle: "Texas punches 7th straight ticket to IX Cup Final",
        recapText: "In a dominant performance, the Texas Elite Spartans overwhelmed the Washington Prodigy 33-6 to secure their 7th straight berth in the IX Cup Championship Game."
      },
      {
        id: "wnfc-conf-2",
        round: "Western Championship",
        conference: "Western",
        team1: { name: "San Diego Rebellion", logoUrl: "https://www.hostedlogos.com/football/wnfc/Rebellion_logo_large.png", seed: 1, conference: "Western" },
        team2: { name: "Utah Falconz", logoUrl: "https://www.hostedlogos.com/football/wnfc/Falconz_logo_large.png", seed: 2, conference: "Western" },
        score1: 20,
        score2: 0,
        winner: "San Diego Rebellion",
        date: "June 7, 2026",
        recapTitle: "Rebellion Shuts Out Falconz for Western Title",
        recapSubtitle: "San Diego defense forces 4 second-half turnovers",
        recapText: "San Diego clinched the Western Conference crown with a defensive clinic against Utah, pitching a second straight playoff shutout."
      }
    ],
    finalGame: {
      id: "wnfc-final",
      round: "IX Cup Finals",
      conference: "National",
      team1: { name: "Texas Elite Spartans", logoUrl: "https://www.hostedlogos.com/football/wnfc/EliteSpartans_logo_large.png", seed: 1, conference: "Eastern" },
      team2: { name: "San Diego Rebellion", logoUrl: "https://www.hostedlogos.com/football/wnfc/Rebellion_logo_large.png", seed: 1, conference: "Western" },
      score1: 34,
      score2: 14,
      winner: "Texas Elite Spartans",
      date: "June 21, 2026",
      recapTitle: "Texas Elite Spartans Capture 6th Consecutive IX Cup Title",
      recapSubtitle: "IX Cup Finals MVP Michelle Angel accounts for 4 total touchdowns",
      recapText: "The Texas Elite Spartans completed an unblemished 9-0 season with a 34-14 triumph over the San Diego Rebellion in Frisco, Texas. Quarterback Michelle Angel passed for 2 scores and rushed for 2 more, while the offensive line surrendered zero sacks."
    }
  },
  "WFA PRO": {
    name: "WFA PRO NATIONAL PLAYOFF BRACKET",
    badge: "WFA PRO",
    trophyTitle: "NATIONAL CHAMPIONS: MINNESOTA VIXEN (42 - 14)",
    location: "Canton, OH • Tom Benson Hall of Fame Stadium",
    semifinals: [
      {
        id: "wfa-semi-1",
        round: "American Conf Semifinal",
        conference: "American",
        team1: { name: "Minnesota Vixen", logoUrl: "https://www.hostedlogos.com/football/wfa/Vixen_logo_large.png", seed: 1, conference: "American" },
        team2: { name: "St. Louis Slam", logoUrl: "", seed: 2, conference: "American" },
        score1: 37,
        score2: 16,
        winner: "Minnesota Vixen",
        date: "June 27, 2026",
        recapTitle: "Minnesota Vixen Avenge Sole Defeat in Playoff Opener",
        recapSubtitle: "Erin Kelley leads explosive 37-point output",
        recapText: "Minnesota avenged their only regular-season loss by overwhelming St. Louis 37-16 in the postseason opener."
      },
      {
        id: "wfa-semi-2",
        round: "American Conf Semifinal",
        conference: "American",
        team1: { name: "Salt Lake Wildcats", logoUrl: "", seed: 1, conference: "American" },
        team2: { name: "Cali War", logoUrl: "", seed: 2, conference: "American" },
        score1: 23,
        score2: 6,
        winner: "Salt Lake Wildcats",
        date: "June 27, 2026",
        recapTitle: "Salt Lake Wildcats Stay Unbeaten with 23-6 Victory",
        recapSubtitle: "Wildcats defense holds Cali War to single score",
        recapText: "Undefeated Salt Lake Wildcats advanced to the American Conference Championship with a disciplined 23-6 triumph over Cali War."
      },
      {
        id: "wfa-semi-3",
        round: "National Conf Semifinal",
        conference: "National",
        team1: { name: "Pittsburgh Passion", logoUrl: "", seed: 1, conference: "National" },
        team2: { name: "Mile High Blaze", logoUrl: "", seed: 4, conference: "National" },
        score1: 44,
        score2: 6,
        winner: "Pittsburgh Passion",
        date: "June 27, 2026",
        recapTitle: "Pittsburgh Passion Surge Past Mile High Blaze",
        recapSubtitle: "Passion offense piles up 44 points in quarterfinal rout",
        recapText: "Pittsburgh Passion dominated from start to finish against Mile High Blaze, cruising to a 44-6 postseason victory."
      },
      {
        id: "wfa-semi-4",
        round: "National Conf Semifinal",
        conference: "National",
        team1: { name: "D.C. Divas", logoUrl: "", seed: 2, conference: "National" },
        team2: { name: "Tampa Bay Inferno", logoUrl: "", seed: 3, conference: "National" },
        score1: 33,
        score2: 7,
        winner: "D.C. Divas",
        date: "June 27, 2026",
        recapTitle: "D.C. Divas Roll Past Tampa Bay Inferno",
        recapSubtitle: "Explosive passing attack secures 33-7 win",
        recapText: "D.C. Divas overpowered Tampa Bay Inferno 33-7 behind Amanda Congialdi's precision passing to set up a rematch with Pittsburgh."
      }
    ],
    championships: [
      {
        id: "wfa-conf-1",
        round: "American Conf Final",
        conference: "American",
        team1: { name: "Minnesota Vixen", logoUrl: "https://www.hostedlogos.com/football/wfa/Vixen_logo_large.png", seed: 1, conference: "American" },
        team2: { name: "Salt Lake Wildcats", logoUrl: "", seed: 1, conference: "American" },
        score1: 23,
        score2: 20,
        winner: "Minnesota Vixen",
        date: "July 11, 2026",
        recapTitle: "Minnesota Vixen Edge Salt Lake Wildcats in Walk-Off Thriller",
        recapSubtitle: "Michaela Duriskova's 39-yard FG caps 14-point comeback to deal Wildcats 1st loss in team history",
        recapText: "The Minnesota Vixen punched their ticket back to the WFA Pro National Championship after a thrilling 23-20 walk-off victory over the Salt Lake Wildcats in the American Conference Championship. Minnesota rallied back from a 14-0 deficit to tie the game at 20-20 before kicker Michaela Duriskova drilled a 39-yard game-winning field goal as time expired. The heartbreaking defeat marked the first-ever loss in Salt Lake Wildcats franchise history."
      },
      {
        id: "wfa-conf-2",
        round: "National Conf Final",
        conference: "National",
        team1: { name: "Pittsburgh Passion", logoUrl: "", seed: 1, conference: "National" },
        team2: { name: "D.C. Divas", logoUrl: "", seed: 2, conference: "National" },
        score1: 35,
        score2: 23,
        winner: "Pittsburgh Passion",
        date: "July 11, 2026",
        recapTitle: "Pittsburgh Passion Secure National Conference Title",
        recapSubtitle: "Passion pull away for 35-23 victory over rival D.C. Divas",
        recapText: "Pittsburgh Passion avenged a regular-season loss to D.C. with a 35-23 victory to capture the National Conference Championship and advance to Canton."
      }
    ],
    finalGame: {
      id: "wfa-pro-final",
      round: "WFA Pro Championship",
      conference: "National",
      team1: { name: "Minnesota Vixen", logoUrl: "https://www.hostedlogos.com/football/wfa/Vixen_logo_large.png", seed: 1, conference: "American" },
      team2: { name: "Pittsburgh Passion", logoUrl: "https://www.hostedlogos.com/football/wfa/Passion_logo_large.png", seed: 1, conference: "National" },
      score1: 42,
      score2: 14,
      winner: "Minnesota Vixen",
      date: "July 25, 2026",
      recapTitle: "Minnesota Vixen Capture 1st National Championship in Franchise History",
      recapSubtitle: "Erin Kelley goes 15/20 (11/11 1st half); Paige Condie returns 50-yd pick-six",
      recapText: "On ESPN2 at Tom Benson Hall of Fame Stadium in Canton, Ohio, the Minnesota Vixen dismantled Pittsburgh 42-14. Championship MVP Erin Kelley started 11-for-11 in the first half while the defense forced five turnovers as Minnesota snapped an 0-4 title game drought to win its first national championship since being founded in 1999."
    }
  },
  "WFA D2": {
    name: "WFA DIVISION II PLAYOFF BRACKET",
    badge: "WFA D2",
    trophyTitle: "D2 NATIONAL CHAMPIONS: BALTIMORE NIGHTHAWKS (22 - 20)",
    location: "Canton, OH • Tom Benson Hall of Fame Stadium",
    semifinals: [
      {
        id: "d2-semi-1",
        round: "D2 Quarterfinals",
        conference: "National",
        team1: { name: "Baltimore Nighthawks", logoUrl: "https://www.hostedlogos.com/football/wfa/Nighthawks_logo_large.png", seed: 2, conference: "North" },
        team2: { name: "West Palm Beach Coyotes", logoUrl: "", seed: 1, conference: "South" },
        score1: 15,
        score2: 6,
        winner: "Baltimore Nighthawks",
        date: "June 27, 2026",
        recapTitle: "Nighthawks Stifle Coyotes in Road Defensive Masterclass",
        recapSubtitle: "Baltimore defense surrenders just 6 points in road playoff test",
        recapText: "Baltimore traveled south and put on a defensive clinic, suppressing West Palm Beach 15-6 to advance to the D2 Semifinals."
      },
      {
        id: "d2-semi-2",
        round: "D2 Quarterfinals",
        conference: "National",
        team1: { name: "Atlanta Rage", logoUrl: "", seed: 3, conference: "South" },
        team2: { name: "Tri State Warriors", logoUrl: "", seed: 1, conference: "North" },
        score1: 31,
        score2: 12,
        winner: "Atlanta Rage",
        date: "June 27, 2026",
        recapTitle: "Atlanta Rage Upset Tri State Warriors on the Road",
        recapSubtitle: "Explosive offense powers 31-12 quarterfinal victory",
        recapText: "Atlanta Rage pulled off an impressive road victory, knocking off top-seeded Tri State Warriors 31-12."
      },
      {
        id: "d2-semi-3",
        round: "D2 Quarterfinals",
        conference: "American",
        team1: { name: "OKC Force", logoUrl: "", seed: 1, conference: "West" },
        team2: { name: "Michigan Mercenaries", logoUrl: "", seed: 3, conference: "Central" },
        score1: 46,
        score2: 0,
        winner: "OKC Force",
        date: "June 27, 2026",
        recapTitle: "OKC Force Roll Past Michigan Mercenaries in 46-0 Shutout",
        recapSubtitle: "Unbeaten Force dominate all three phases",
        recapText: "OKC Force overwhelmed Michigan 46-0 behind a punishing ground game and stifling defense."
      },
      {
        id: "d2-semi-4",
        round: "D2 Quarterfinals",
        conference: "American",
        team1: { name: "Derby City Dynamite", logoUrl: "", seed: 2, conference: "Central" },
        team2: { name: "Lansing Legacy", logoUrl: "", seed: 1, conference: "Central" },
        score1: 15,
        score2: 0,
        winner: "Derby City Dynamite",
        date: "June 27, 2026",
        recapTitle: "Derby City Dynamite Shut Out Lansing Legacy 15-0",
        recapSubtitle: "Physical defensive front pitches postseason shutout",
        recapText: "Derby City blanked Lansing Legacy 15-0 to earn a semifinal matchup against undefeated OKC Force."
      }
    ],
    championships: [
      {
        id: "d2-conf-1",
        round: "D2 Semifinals",
        conference: "National",
        team1: { name: "Baltimore Nighthawks", logoUrl: "https://www.hostedlogos.com/football/wfa/Nighthawks_logo_large.png", seed: 2, conference: "North" },
        team2: { name: "Atlanta Rage", logoUrl: "", seed: 3, conference: "South" },
        score1: 34,
        score2: 6,
        winner: "Baltimore Nighthawks",
        date: "July 11, 2026",
        recapTitle: "Nighthawks Soar Past Atlanta Rage into D2 Finals",
        recapSubtitle: "Balanced attack builds commanding lead in Baltimore",
        recapText: "Baltimore exploded for 34 points while keeping Atlanta to a single score, punching their ticket to Canton."
      },
      {
        id: "d2-conf-2",
        round: "D2 Semifinals",
        conference: "American",
        team1: { name: "OKC Force", logoUrl: "", seed: 1, conference: "West" },
        team2: { name: "Derby City Dynamite", logoUrl: "", seed: 2, conference: "Central" },
        score1: 27,
        score2: 7,
        winner: "OKC Force",
        date: "July 11, 2026",
        recapTitle: "OKC Force Power Past Derby City Dynamite 27-7",
        recapSubtitle: "Force stay undefeated heading into Canton championship",
        recapText: "OKC Force stayed unbeaten at 8-0 by handling Derby City Dynamite 27-7 in the American Conference D2 Final."
      }
    ],
    finalGame: {
      id: "d2-final",
      round: "WFA D2 Championship",
      conference: "National",
      team1: { name: "Baltimore Nighthawks", logoUrl: "https://www.hostedlogos.com/football/wfa/Nighthawks_logo_large.png", seed: 2, conference: "North" },
      team2: { name: "OKC Force", logoUrl: "https://www.hostedlogos.com/football/wfa/Force_logo_large.png", seed: 1, conference: "West" },
      score1: 22,
      score2: 20,
      winner: "Baltimore Nighthawks",
      date: "July 24, 2026",
      recapTitle: "Baltimore Nighthawks Win First National Title in Franchise History",
      recapSubtitle: "Nighthawks edge undefeated OKC Force 22-20 in Canton, Ohio",
      recapText: "Under Head Coach Mike Lynn, the Baltimore Nighthawks completed a 3-0 playoff sweep by defeating previously undefeated OKC Force 22-20 at Tom Benson Hall of Fame Stadium in Canton, Ohio—capturing the first national championship in the Nighthawks' 19-year history."
    }
  },
  "AWFL": {
    name: "AWFL EMERALD BOWL III PLAYOFF BRACKET",
    badge: "AWFL",
    trophyTitle: "EMERALD BOWL CHAMPIONS: NEW YORK KNOCKOUT (19 - 8)",
    location: "San Antonio, TX • Emerald Bowl III",
    semifinals: [
      {
        id: "awfl-semi-1",
        round: "AWFL Round 1",
        conference: "Northeast",
        team1: { name: "New York Knockout", logoUrl: "https://www.hostedlogos.com/football/awfl/Knockout_logo_large.png", seed: 2, conference: "Northeast" },
        team2: { name: "River City Sting", logoUrl: "", seed: 7, conference: "Midwest" },
        score1: 49,
        score2: 0,
        winner: "New York Knockout",
        date: "June 20, 2026",
        recapTitle: "Knockout Open Postseason with 49-0 Shutout Sweep",
        recapSubtitle: "Dominant start to emotional postseason march",
        recapText: "New York began their postseason run with complete control on both sides of the ball, shutting out River City Sting 49-0."
      },
      {
        id: "awfl-semi-2",
        round: "AWFL Round 2",
        conference: "Northeast",
        team1: { name: "New York Knockout", logoUrl: "https://www.hostedlogos.com/football/awfl/Knockout_logo_large.png", seed: 2, conference: "Northeast" },
        team2: { name: "Upstate Predators", logoUrl: "", seed: 3, conference: "Northeast" },
        score1: 46,
        score2: 20,
        winner: "New York Knockout",
        date: "June 27, 2026",
        recapTitle: "Knockout Power Past Upstate Predators 46-20",
        recapSubtitle: "New York advances to Conference Championship",
        recapText: "New York's high-octane offense racked up 46 points to defeat Upstate Predators 46-20 and earn a berth in the Conference Championship."
      }
    ],
    championships: [
      {
        id: "awfl-conf-1",
        round: "Conference Championship",
        conference: "Northeast",
        team1: { name: "New York Knockout", logoUrl: "https://www.hostedlogos.com/football/awfl/Knockout_logo_large.png", seed: 2, conference: "Northeast" },
        team2: { name: "Columbus Mystic", logoUrl: "", seed: 1, conference: "Midwest" },
        score1: 20,
        score2: 12,
        winner: "New York Knockout",
        date: "July 11, 2026",
        recapTitle: "New York Knockout Seal Conference Title Over Columbus Mystic",
        recapSubtitle: "Knockout punch ticket to Emerald Bowl III in San Antonio",
        recapText: "In a physical battle, New York defeated Columbus Mystic 20-12 to capture the Conference Championship and advance to Emerald Bowl III."
      },
      {
        id: "awfl-conf-2",
        round: "Southwest Conf Final",
        conference: "Southwest",
        team1: { name: "Carolina Stars", logoUrl: "", seed: 1, conference: "Southwest" },
        team2: { name: "Oklahoma Rage", logoUrl: "", seed: 2, conference: "Southwest" },
        score1: 12,
        score2: 7,
        winner: "Carolina Stars",
        date: "July 11, 2026",
        recapTitle: "Carolina Stars Top Previously Unbeaten Oklahoma Rage 12-7",
        recapSubtitle: "Defensive stand sends Carolina to Emerald Bowl III",
        recapText: "Carolina Stars handed the previously undefeated Oklahoma Rage a 12-7 defeat to win the AWFL Southwest Conference Championship."
      }
    ],
    finalGame: {
      id: "awfl-final",
      round: "Emerald Bowl III",
      conference: "National",
      team1: { name: "New York Knockout", logoUrl: "https://www.hostedlogos.com/football/awfl/Knockout_logo_large.png", seed: 2, conference: "Northeast" },
      team2: { name: "Carolina Stars", logoUrl: "https://www.hostedlogos.com/football/awfl/Stars_logo_large.png", seed: 1, conference: "Southwest" },
      score1: 19,
      score2: 8,
      winner: "New York Knockout",
      date: "July 25, 2026",
      recapTitle: "New York Knockout Win Emerald Bowl III to Complete 10-0 Undefeated Season",
      recapSubtitle: "Knockout overcome early 8-0 deficit to claim inaugural AWFL crown",
      recapText: "Under Head Coach Lou Butts, the New York Knockout finished a perfect 10-0 season by defeating the Carolina Stars 19-8 in San Antonio. Quarterback Eden Messemer and two-touchdown playmaker Katie Salisbury engineered 19 unanswered points."
    }
  }
};

export default function PlayoffBracket({ initialLeague = "WNFC" }: PlayoffBracketProps) {
  const [activeLeague, setActiveLeague] = useState<string>(initialLeague);
  const [selectedGame, setSelectedGame] = useState<PlayoffGame | null>(null);

  useEffect(() => {
    if (initialLeague) {
      setActiveLeague(initialLeague);
    }
  }, [initialLeague]);

  const currentBracket = ALL_LEAGUE_BRACKETS[activeLeague] || ALL_LEAGUE_BRACKETS["WNFC"];

  const handleLogoError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.style.display = "none";
  };

  return (
    <div className="bg-[#F2F0EA]/40 border-2 border-black p-6 sm:p-8 rounded-none my-4">
      {/* HEADER & LEAGUE SELECTOR */}
      <div className="border-b border-black/15 pb-6 mb-6 text-center">
        <h3 className="font-display text-2xl sm:text-4xl italic font-black text-[#1A1A1A] uppercase leading-tight">
          {currentBracket.name}
        </h3>
        <p className="font-mono text-[10px] uppercase tracking-wider text-gray-500 mt-1">
          {currentBracket.location} • Click any matchup card to view game recap & stats
        </p>

        {/* 4 LEAGUES SWITCHER */}
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {["WNFC", "WFA PRO", "WFA D2", "AWFL"].map((lg) => {
            const isSel = activeLeague === lg;
            return (
              <button
                key={lg}
                onClick={() => setActiveLeague(lg)}
                className={`px-4 py-2 font-mono text-[10px] font-black uppercase tracking-wider border cursor-pointer transition-all ${
                  isSel
                    ? "bg-black text-[#F2F0EA] border-black shadow-md ring-1 ring-amber-400"
                    : "bg-white text-gray-700 border-black/20 hover:border-black"
                }`}
              >
                {lg} BRACKET
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-COLUMN BRACKET DIAGRAM */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch bg-white p-6 border border-black/15 shadow-sm">
        
        {/* COLUMN 1: SEMIFINALS / EARLY ROUNDS */}
        <div className="flex flex-col justify-between">
          <div className="text-left font-mono text-[9px] font-black tracking-[0.2em] text-[#8b0000] uppercase mb-4 border-b border-black/10 pb-2">
            EARLY POSTSEASON / SEMIFINALS
          </div>
          <div className="flex flex-col gap-6 flex-1 justify-center">
            {currentBracket.semifinals.map((game) => (
              <motion.div
                key={game.id}
                whileHover={{ y: -2 }}
                onClick={() => setSelectedGame(game)}
                className="bg-[#F2F0EA]/60 p-4 border border-black/20 hover:border-black cursor-pointer transition-all relative"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-mono text-[#8b0000] uppercase tracking-widest font-black">
                    {game.round}
                  </span>
                  <span className="text-[9px] font-mono tracking-wider text-gray-500 font-bold">
                    {game.date}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  {[game.team1, game.team2].map((team, idx) => {
                    const isWinner = game.winner === team.name;
                    const score = idx === 0 ? game.score1 : game.score2;
                    return (
                      <div key={team.name} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          {team.logoUrl ? (
                            <img src={team.logoUrl} onError={handleLogoError} className="w-4 h-4 object-contain shrink-0" />
                          ) : (
                            <Shield className="w-4 h-4 text-gray-400 shrink-0" />
                          )}
                          <span className={`font-sans tracking-wide uppercase text-[11px] truncate ${isWinner ? "font-black text-black" : "text-gray-500"}`}>
                            {team.name}
                          </span>
                        </div>
                        <span className={`font-mono text-xs font-black ml-2 ${isWinner ? "text-black" : "text-gray-400"}`}>
                          {score}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 pt-2 border-t border-dashed border-black/10 flex justify-between items-center text-[9px] text-gray-500 font-mono uppercase">
                  <span>GAME RECAP</span>
                  <span className="text-black font-bold flex items-center">
                    DETAILS <ChevronRight className="w-3 h-3 ml-0.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* COLUMN 2: CONFERENCE FINALS */}
        <div className="flex flex-col justify-between">
          <div className="text-left font-mono text-[9px] font-black tracking-[0.2em] text-[#8b0000] uppercase mb-4 border-b border-black/10 pb-2">
            CONFERENCE CHAMPIONSHIPS
          </div>
          <div className="flex flex-col gap-6 flex-1 justify-center">
            {currentBracket.championships.map((game) => (
              <motion.div
                key={game.id}
                whileHover={{ y: -2 }}
                onClick={() => setSelectedGame(game)}
                className="bg-white p-4 border-2 border-black/30 hover:border-black cursor-pointer transition-all relative"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-mono text-black uppercase tracking-widest font-black flex items-center gap-1">
                    <Award className="w-3 h-3 text-[#8b0000]" /> {game.round}
                  </span>
                  <span className="text-[9px] font-mono tracking-wider text-gray-500 font-bold">
                    {game.date}
                  </span>
                </div>

                <div className="flex flex-col gap-2 my-2">
                  {[game.team1, game.team2].map((team, idx) => {
                    const isWinner = game.winner === team.name;
                    const score = idx === 0 ? game.score1 : game.score2;
                    return (
                      <div key={team.name} className="flex justify-between items-center">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          {team.logoUrl ? (
                            <img src={team.logoUrl} onError={handleLogoError} className="w-4 h-4 object-contain shrink-0" />
                          ) : (
                            <Shield className="w-4 h-4 text-gray-400 shrink-0" />
                          )}
                          <span className={`font-sans tracking-wide uppercase text-[11px] truncate ${isWinner ? "font-black text-black" : "text-gray-500"}`}>
                            {team.name}
                          </span>
                        </div>
                        <span className={`font-mono text-xs font-black ml-2 ${isWinner ? "text-black text-sm" : "text-gray-400"}`}>
                          {score}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-2 pt-2 border-t border-black/10 flex justify-between items-center text-[9px] text-gray-600 font-mono uppercase font-bold">
                  <span>WINNER: {game.winner}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-black" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* COLUMN 3: LEAGUE CHAMPIONSHIP FINALS */}
        <div className="flex flex-col justify-between">
          <div className="text-left font-mono text-[9px] font-black tracking-[0.2em] text-[#8b0000] uppercase mb-4 border-b border-black/10 pb-2">
            NATIONAL CHAMPIONSHIP FINALS
          </div>

          <motion.div
            whileHover={{ y: -2 }}
            onClick={() => setSelectedGame(currentBracket.finalGame)}
            className="bg-black text-white p-5 border-4 border-[#C5A059] shadow-lg cursor-pointer transition-all relative flex-1 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center border-b border-white/20 pb-2 mb-3">
                <span className="text-[9px] font-mono text-[#E5C158] font-black uppercase tracking-[0.2em] flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>{currentBracket.finalGame.round}</span>
                </span>
                <span className="text-[9px] font-mono tracking-wider text-amber-200 font-bold">
                  {currentBracket.finalGame.date}
                </span>
              </div>

              <div className="flex flex-col gap-3 my-4">
                {[currentBracket.finalGame.team1, currentBracket.finalGame.team2].map((team, idx) => {
                  const isWinner = currentBracket.finalGame.winner === team.name;
                  const score = idx === 0 ? currentBracket.finalGame.score1 : currentBracket.finalGame.score2;
                  return (
                    <div key={team.name} className="flex justify-between items-center p-2 bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        {team.logoUrl ? (
                          <img src={team.logoUrl} onError={handleLogoError} className="w-5 h-5 object-contain shrink-0" />
                        ) : (
                          <Trophy className="w-4 h-4 text-[#E5C158] shrink-0" />
                        )}
                        <span className={`font-sans tracking-wide uppercase text-xs truncate ${isWinner ? "font-black text-[#E5C158]" : "text-gray-300"}`}>
                          {team.name}
                        </span>
                      </div>
                      <span className={`font-mono font-black ${isWinner ? "text-[#E5C158] text-lg" : "text-gray-400 text-sm"}`}>
                        {score}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-white/20 bg-[#C5A059] text-black p-2.5 font-mono text-[10px] font-black uppercase text-center tracking-wider">
              {currentBracket.trophyTitle}
            </div>
          </motion.div>
        </div>

      </div>

      {/* GAME RECAP MODAL */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
            onClick={() => setSelectedGame(null)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F2F0EA] border-2 border-black max-w-2xl w-full p-6 sm:p-8 max-h-[85vh] overflow-y-auto shadow-2xl"
            >
              <div className="flex justify-between items-start border-b border-black/10 pb-4 mb-4">
                <div>
                  <span className="font-mono text-[9px] uppercase text-[#8b0000] font-black tracking-widest">
                    {activeLeague} PLAYOFFS • {selectedGame.round}
                  </span>
                  <h3 className="font-display italic text-2xl sm:text-3xl font-black text-[#1A1A1A] leading-tight mt-1">
                    {selectedGame.recapTitle || `${selectedGame.team1.name} vs ${selectedGame.team2.name}`}
                  </h3>
                  {selectedGame.recapSubtitle && (
                    <p className="font-serif italic text-xs text-gray-600 mt-1">
                      {selectedGame.recapSubtitle}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => setSelectedGame(null)}
                  className="px-3 py-1 text-[9px] font-mono border border-black hover:bg-black hover:text-white transition-all font-bold"
                >
                  CLOSE ✕
                </button>
              </div>

              {/* SCOREBOARD BAR */}
              <div className="grid grid-cols-3 gap-2 bg-black text-white p-4 text-center items-center mb-6">
                <div>
                  <div className="font-sans font-black text-sm uppercase text-amber-200">{selectedGame.team1.name}</div>
                </div>
                <div>
                  <span className="text-[8px] font-mono text-gray-400 uppercase tracking-widest">FINAL SCORE</span>
                  <div className="text-2xl font-mono font-black text-[#E5C158]">
                    {selectedGame.score1} : {selectedGame.score2}
                  </div>
                  <div className="text-[9px] font-mono text-gray-400">{selectedGame.date}</div>
                </div>
                <div>
                  <div className="font-sans font-black text-sm uppercase text-amber-200">{selectedGame.team2.name}</div>
                </div>
              </div>

              {/* RECAP TEXT */}
              <div className="font-serif text-sm leading-relaxed text-gray-800 space-y-3 mb-6 bg-white p-4 border border-black/10">
                <p>{selectedGame.recapText || "High-intensity postseason matchup executed with precision football."}</p>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedGame(null)}
                  className="py-2 px-6 bg-black text-[#F2F0EA] text-xs font-mono font-black uppercase cursor-pointer hover:bg-gray-800 transition-all"
                >
                  Return to Bracket
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
