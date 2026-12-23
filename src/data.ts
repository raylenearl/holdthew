import { PlayoffGame, MvpCandidate, WfaTeam, WfaPostseasonGame, ChampionLeague, Top26Player, Top26TeamRanking } from "./types";

export const EASTERN_TEAM_SPARTANS = { name: "Texas Elite Spartans", logoUrl: "https://www.hostedlogos.com/football/wnfc/EliteSpartans_logo_large.png", seed: 1, conference: "Eastern" as const };
export const EASTERN_TEAM_ATLANTA = { name: "Atlanta Truth", logoUrl: "https://www.hostedlogos.com/football/wnfc/Truth_logo_large.png", seed: 4, conference: "Eastern" as const };
export const EASTERN_TEAM_WASHINGTON = { name: "Washington Prodigy", logoUrl: "https://www.hostedlogos.com/football/wnfc/Prodigy_logo_large.png", seed: 2, conference: "Eastern" as const };
export const EASTERN_TEAM_MISSISSIPPI = { name: "Mississippi Panthers", logoUrl: "https://www.hostedlogos.com/football/wnfc/Panthers_logo_large.png", seed: 3, conference: "Eastern" as const };

export const WESTERN_TEAM_SAN_DIEGO = { name: "San Diego Rebellion", logoUrl: "https://www.hostedlogos.com/football/wnfc/Rebellion_logo_large.png", seed: 1, conference: "Western" as const };
export const WESTERN_TEAM_LOS_ANGELES = { name: "LA Legends", logoUrl: "https://www.hostedlogos.com/football/wnfc/Legends_logo_large.png", seed: 4, conference: "Western" as const };
export const WESTERN_TEAM_UTAH = { name: "Utah Falconz", logoUrl: "https://www.hostedlogos.com/football/wnfc/Falconz_logo_large.png", seed: 2, conference: "Western" as const };
export const WESTERN_TEAM_KANSAS_CITY = { name: "Kansas City Glory", logoUrl: "https://www.hostedlogos.com/football/wnfc/Glory_logo_large.png", seed: 3, conference: "Western" as const };

export const PLAYOFF_GAMES: PlayoffGame[] = [
  // EASTERN SEMIFINALS
  {
    id: "east-semi-1",
    round: "Semifinal",
    conference: "Eastern",
    team1: EASTERN_TEAM_SPARTANS,
    team2: EASTERN_TEAM_ATLANTA,
    score1: 28,
    score2: 6,
    winner: "Texas Elite Spartans",
    date: "June 4, 2026",
    recapTitle: "Spartans Overwhelm Truth Behind Dominant Defense",
    recapSubtitle: "Texas physical front controls the line of scrimmage",
    recapText: "The defending IX Cup champion Texas Elite Spartans wasted no time reminding the league why they're the team to beat, dominating Atlanta 28-6. The Spartans jumped out to an early lead behind star running back Tara \"Turbo\" Thomas, who sliced through the Atlanta defense on a shifty touchdown run. Texas quickly established that this battle would be won in the trenches, with the physical and athletic offensive line controlling the line of scrimmage from the opening whistle. The Texas defense was relentless, overwhelming Atlanta's offense and forcing turnovers and punts. The Spartans' defense smothered every attempt by the Truth to gain momentum, helping Texas build a commanding 21-0 first-half lead. With the victory, Texas advanced to the Eastern Conference Championship."
  },
  {
    id: "east-semi-2",
    round: "Semifinal",
    conference: "Eastern",
    team1: EASTERN_TEAM_WASHINGTON,
    team2: EASTERN_TEAM_MISSISSIPPI,
    score1: 14,
    score2: 13,
    winner: "Washington Prodigy",
    date: "June 4, 2026",
    recapTitle: "Prodigy Snaps Forward in One-Point Nailbiter",
    recapSubtitle: "Washington holds off late Panthers touchdown surge",
    recapText: "In a spectacular defensive trade-off, the Washington Prodigy held off a late fourth-quarter rally by the Mississippi Panthers to secure a 14-13 victory. The Prodigy utilized a clock-draining ground attack and timely passing to build a slim lead. Mississippi responded with a dramatic deep driving touchdown with under a minute left, but the crucial extra-point attempt sailed wide, sealing the victory for Washington and booking their spot in the conference title match."
  },
  // EASTERN CHAMPIONSHIP
  {
    id: "east-champ",
    round: "Championship",
    conference: "Eastern",
    team1: EASTERN_TEAM_SPARTANS,
    team2: EASTERN_TEAM_WASHINGTON,
    score1: 33,
    score2: 6,
    winner: "Texas Elite Spartans",
    date: "June 6, 2026",
    recapTitle: "Spartans Dominate Prodigy in Eastern Title Clash",
    recapSubtitle: "Texas punches 7th straight ticket to IX Cup Final",
    recapText: "In a dominant performance, the Texas Elite Spartans overwhelmed the Washington Prodigy 33-6 to secure their 7th straight berth in the IX Cup Championship Game. The Spartans' defense was relentless from start to finish, holding the Prodigy to a season-low six points. Texas established control early and never relinquished it, with quarterback Michelle Angel continuing her stellar postseason run. The Spartans' defense, led by Whitney Palmer and the defensive line, consistently disrupted Washington's offensive rhythm and forced multiple turnovers. Despite Washington's efforts, the Prodigy simply couldn't match the intensity and execution of the defending champions. With the victory, Texas advanced to the championship game at 8-0, remaining undefeated through the entire season and postseason."
  },

  // WESTERN SEMIFINALS
  {
    id: "west-semi-1",
    round: "Semifinal",
    conference: "Western",
    team1: WESTERN_TEAM_SAN_DIEGO,
    team2: WESTERN_TEAM_LOS_ANGELES,
    score1: 30,
    score2: 0,
    winner: "San Diego Rebellion",
    date: "June 5, 2026",
    recapTitle: "Rebellion Dominates in Shutout Statement Victory",
    recapSubtitle: "San Diego defense suffocates Legends' offensive gameplan",
    recapText: "San Diego announced itself as the team to beat with a devastating shutout victory over the Los Angeles Legends. The Rebellion's defense was suffocating from the opening whistle, completely shutting down the Legends' offense. On a pivotal third-and-short near the goal line on their first drive, quarterback Danny Trainor escaped a sure sack and improvised one of the most exciting plays of the postseason, flipping the ball to Kesz Wesley who powered into the end zone. All-Pro kicker Jocelyn Charette added a 36-yard field goal as San Diego built a 10-0 halftime lead. The second half belonged entirely to the Rebellion defense. San Diego's defensive front, led by star playmaker Brittani Lusain, controlled the line of scrimmage and bottled up the Legends. The Rebellion continued to attack in all phases, including a spectacular punt return touchdown by Alicia Zappia-Neeley. Balanced offense. Dominant defense. Special teams excellence. San Diego checked every box."
  },
  {
    id: "west-semi-2",
    round: "Semifinal",
    conference: "Western",
    team1: WESTERN_TEAM_UTAH,
    team2: WESTERN_TEAM_KANSAS_CITY,
    score1: 22,
    score2: 19,
    winner: "Utah Falconz",
    date: "June 5, 2026",
    recapTitle: "Falconz Outlast Glory in High-Scoring Drama",
    recapSubtitle: "Triple option offense powers Utah to next round",
    recapText: "The Utah Falconz leaned heavily on their signature triple-option physical running scheme to outlast the Kansas City Glory in a 22-19 offensive slugfest. Kansas City was led by explosive plays from running back Maria Fautali, who broke free for two long touchdowns. However, Utah's methodical clock control, combined with a crucial fourth-quarter intercept, allowed the Falconz to grind out the final minutes and advance to the Western Championship against the San Diego Rebellion."
  },
  // WESTERN CHAMPIONSHIP
  {
    id: "west-champ",
    round: "Championship",
    conference: "Western",
    team1: WESTERN_TEAM_SAN_DIEGO,
    team2: WESTERN_TEAM_UTAH,
    score1: 20,
    score2: 0,
    winner: "San Diego Rebellion",
    date: "June 7, 2026",
    recapTitle: "Rebellion Shuts Out Falconz in Physical Battle",
    recapSubtitle: "San Diego secondary forces critical turnovers to block Utah",
    recapText: "In a defensive slugfest worthy of a championship game, the San Diego Rebellion suffocated the Utah Falconz offense to win 20-0 and punch their ticket to the IX Cup. The first half was defined by turnovers and forced punts, with both defenses trading blows. San Diego struck first behind All-Pro kicker Jocelyn Charette's 43-yard field goal. Just before halftime, Rebellion quarterback Danny Trainor engineered a critical red-zone drive and capped it with a quarterback keeper to extend the lead to 10-0. The defining moment came early in the second half when Katie Claxton stepped in front of a Falconz pass and returned it for a Pick-6, extending the lead to 20-0. The Rebellion defense, led by defensive lineman Sabrina Kessler and linebacker duo Brittani Lusain and Katie Claxton, consistently disrupted the Falconz's triple option rhythm. Utah repeatedly moved the ball into scoring position only to see drives end with turnovers. San Diego's suffocating defense earned them a championship berth."
  },
  {
    id: "ix-cup",
    round: "IX Cup",
    conference: "Western",
    team1: EASTERN_TEAM_SPARTANS,
    team2: WESTERN_TEAM_SAN_DIEGO,
    score1: 34,
    score2: 14,
    winner: "Texas Elite Spartans",
    date: "June 21, 2026",
    recapTitle: "Spartans Conquer IX Cup with 34-14 Final Victory",
    recapSubtitle: "Texas Elite completes perfect 9-0 campaign over San Diego",
    recapText: "Frisco, Texas — The Texas Elite Spartans cemented their place as one of the greatest dynasties in women's football history, defeating the San Diego Rebellion 34-14 in the IX Cup Championship Game. The Rebels' legendary shutout defense met its match against a balanced, explosive Texas offense. Tara 'Turbo' Thomas opened the scoring with a brilliant 14-yard touchdown run, and quarterback Michelle Angel kept the air attack moving, throwing for two critical touchdowns. Despite a valiant effort by Rebellion quarterback Danny Trainor and a touchdown catch by Kesz Wesley, Texas's physical front control in the trenches proved insurmountable. With this 34-14 victory, the Spartans completed an undefeated 9-0 season and claimed their 6th WNFC IX Cup title."
  }
];

export const MVP_CANDIDATES: MvpCandidate[] = [
  {
    id: "mvp-1",
    name: "Leilani Caamal",
    team: "Golden State Storm",
    logoUrl: "https://www.hostedlogos.com/football/wnfc/Storm_logo_large.png",
    position: "Linebacker",
    category: "Defense",
    statsSummary: "86 combined tackles • 27 solo • 59 assists • 4 TFL • NEW WNFC RECORD",
    narrative: "Leilani Caamal shattered the WNFC single-season tackles record with 86 combined stops through just six games, obliterating the previous mark of 73. Caamal averaged over 14 tackles per game, an almost incomprehensible number that speaks to both her individual dominance and her presence on every single play. She became the heartbeat of Golden State's defense, recording double-digit tackles in multiple games and never finishing below eight. Caamal's record-breaking performance and relentless consistency make her a legitimate MVP candidate despite her team falling short of the playoffs.",
    keyStats: [
      { label: "Combined Tackles", value: 86, percentOfMax: 100 },
      { label: "Solo Tackles", value: 27, percentOfMax: 90 },
      { label: "Assists", value: 59, percentOfMax: 100 },
      { label: "Tackles for Loss (TFL)", value: 4, percentOfMax: 32 }
    ]
  },
  {
    id: "mvp-2",
    name: "Michelle Angel",
    team: "Texas Elite Spartans",
    logoUrl: "https://www.hostedlogos.com/football/wnfc/EliteSpartans_logo_large.png",
    position: "Quarterback",
    category: "Offense",
    statsSummary: "621 passing yards • 13 TDs • 3 INTs • 99.3 rating • 8-0 record",
    narrative: "The unquestioned leader of the only undefeated team in the WNFC, Michelle Angel orchestrated the most dominant season in recent league history. Angel's 13 touchdown passes against just three interceptions showcase her exceptional decision-making and precision, while her 99.3 passer rating leads all quarterbacks. More importantly, she never lost a game. Texas outscored opponents 216-30 this season, and Angel was the steady hand guiding that historic offense. She enters the championship unshakeable, having proven week after week that she's the most valuable player on the most valuable team.",
    keyStats: [
      { label: "Passing TDs", value: 13, percentOfMax: 100 },
      { label: "Passing Yards", value: 621, percentOfMax: 85 },
      { label: "Passer Rating", value: 99.3, percentOfMax: 99 },
      { label: "Win Percentage", value: "100%", percentOfMax: 100 }
    ]
  },
  {
    id: "mvp-3",
    name: "Maria Fautali",
    team: "Kansas City Glory",
    logoUrl: "https://www.hostedlogos.com/football/wnfc/Glory_logo_large.png",
    position: "Running Back",
    category: "Offense",
    statsSummary: "666 rushing yards • 11 rushing TDs • 9.7 yards per carry • 74 total points",
    narrative: "Maria Fautali didn't just lead the league in rushing touchdowns and total points—she redefined what explosive rushing looks like in the WNFC. Her 9.7 yards per carry average is simply staggering, and her 11 rushing touchdowns showcase a rare combination of big-play ability and goal-line dominance. Fautali's 74 total points led all players, and she added four two-point conversions to her résumé. Kansas City's entire offensive identity revolves around Fautali's ability to break games open with one carry, and she delivered all season long.",
    keyStats: [
      { label: "Rushing Yards", value: 666, percentOfMax: 94 },
      { label: "Rushing TDs", value: 11, percentOfMax: 100 },
      { label: "Yards Per Carry", value: 9.7, percentOfMax: 100 },
      { label: "Points Scored", value: 74, percentOfMax: 100 }
    ]
  },
  {
    id: "mvp-4",
    name: "Kendra Gabriel",
    team: "Atlanta Truth",
    logoUrl: "https://www.hostedlogos.com/football/wnfc/Truth_logo_large.png",
    position: "Running Back",
    category: "Offense",
    statsSummary: "578 rushing yards • 9 rushing TDs • 6.6 yards per carry • 56 total points",
    narrative: "Kendra Gabriel was the engine that powered Atlanta to a 4-2 record and the #4 seed in the Eastern Conference playoffs. Her 578 rushing yards ranked second in the league, and her nine rushing touchdowns tied for second-most in the WNFC. Gabriel's 6.6 yards per carry demonstrates her explosive running style and ability to turn every touch into a potential big play. Atlanta's offense ran through Gabriel all season, and her ability to control the clock while also striking quickly made the Truth one of the most balanced teams in football.",
    keyStats: [
      { label: "Rushing Yards", value: 578, percentOfMax: 82 },
      { label: "Rushing TDs", value: 9, percentOfMax: 81 },
      { label: "Yards Per Carry", value: 6.6, percentOfMax: 68 },
      { label: "Points Scored", value: 56, percentOfMax: 75 }
    ]
  },
  {
    id: "mvp-5",
    name: "Whitney Palmer",
    team: "Texas Elite Spartans",
    logoUrl: "https://www.hostedlogos.com/football/wnfc/EliteSpartans_logo_large.png",
    position: "Defensive End",
    category: "Defense",
    statsSummary: "7.5 sacks • 12.5 TFL • 7 QB pressures • League sack leader",
    narrative: "Whitney Palmer terrorized opposing quarterbacks all season, finishing with a league-leading 7.5 sacks and seven quarterback pressures. Palmer was the centerpiece of a Texas defense that allowed just 30 points all season—by far the best mark in the WNFC. Her ability to wreck game plans and force opposing offenses into uncomfortable situations was critical to the Spartans' perfect 8-0 record. Palmer recorded at least half a sack in four of six games, showcasing remarkable consistency and relentless motor. She's one of the best pure pass rushers in women's football.",
    keyStats: [
      { label: "Sacks", value: 7.5, percentOfMax: 100 },
      { label: "Tackles For Loss", value: 12.5, percentOfMax: 100 },
      { label: "QB Pressures", value: 7, percentOfMax: 87 },
      { label: "Team Points Allowed", value: "3.7 / game", percentOfMax: 100 }
    ]
  },
  {
    id: "mvp-6",
    name: "Kassidy Snowden",
    team: "Kansas City Glory",
    logoUrl: "https://www.hostedlogos.com/football/wnfc/Glory_logo_large.png",
    position: "Multi-Position Star",
    category: "Offense", // Classified under offense but plays defense too!
    statsSummary: "3 TDs in playoff game • 52-yard punt return TD • 85-yard kickoff return TD • Dynamic playmaker",
    narrative: "Kassidy Snowden emerged as the most dynamic and versatile player in the WNFC playoffs, playing quarterback, running back, and defensive back for Kansas City while scoring three touchdowns in a single playoff game against the Utah Falconz. Snowden's ability to impact the game in multiple ways—including a 52-yard punt return touchdown and an 85-yard kickoff return for a score—showcases why she's one of the most explosive athletes in women's football. Her willingness to play wherever the team needs her and her ability to make game-changing plays puts her in the MVP conversation.",
    keyStats: [
      { label: "Single-Game Playoff TDs", value: 3, percentOfMax: 100 },
      { label: "Punt Return Yards", value: 52, percentOfMax: 100 },
      { label: "Kickoff Return Yards", value: 85, percentOfMax: 100 },
      { label: "Positions Played", value: "3+", percentOfMax: 100 }
    ]
  }
];

export const WFA_TEAMS: WfaTeam[] = [
  {
    rank: 1,
    name: "Minnesota Vixen",
    logoUrl: "https://www.hostedlogos.com/football/wfa/Vixen_logo_large.png",
    record: "8-1",
    pointsFor: 401,
    pointsAgainst: 130,
    pointDiff: 271,
    nextMatch: "2026 WFA Pro National Champions 👑",
    details: "Erin Kelley (QB): Finals MVP, 11/11 passing in 1st half. Jackie Radford (WR): 2 TD in finals. Defense: 5 takeaways in title game.",
    statsSummary: "2026 WFA Pro National Champions (8-1). Defeated Pittsburgh Passion 42-14 in Canton, OH.",
    narrative: "The Minnesota Vixen captured their first WFA Pro National Championship in Canton, Ohio, finishing an incredible 8-1 postseason campaign. Led by Finals MVP Erin Kelley's perfect 11-for-11 first half and Paige Condie's 50-yard pick-six, Minnesota erased decades of heartbreak and claimed the national title as America's longest continuously operating women's tackle team (est. 1999)."
  },
  {
    rank: 2,
    name: "Pittsburgh Passion",
    logoUrl: "https://www.hostedlogos.com/football/wfa/Passion_logo_large.png",
    record: "7-2",
    pointsFor: 313,
    pointsAgainst: 158,
    pointDiff: 155,
    nextMatch: "WFA Pro National Runner-Up (7-2)",
    details: "Marcelina Chavez (QB): Led National Conference Title run. Ellisyn Knapo (RB): WFA leading rusher. Kaitlain Niedermeyer (LB).",
    statsSummary: "National Conference Champions (7-2). WFA Pro National Runner-Up.",
    narrative: "Pittsburgh Passion put together an outstanding 7-2 campaign (5-1 regular season, 2-1 postseason), capturing the National Conference Championship with a 35-23 win over D.C. Divas before falling to Minnesota in the WFA Pro National Title Game at Hall of Fame Stadium in Canton."
  },
  {
    rank: 3,
    name: "Salt Lake Wildcats",
    logoUrl: "https://www.hostedlogos.com/football/wfa/Wildcats_logo_large.png",
    record: "7-1",
    pointsFor: 333,
    pointsAgainst: 77,
    pointDiff: 256,
    nextMatch: "American Conference Finalist (7-1)",
    details: "Laura Goetz (QB/DB): 116.8 rating, 15 TD/1 INT at QB; 6 INT (2 TD) on Defense. Sam Gordon (RB): 779 rushing yards, 9 TD.",
    statsSummary: "Completed WFA Pro season 7-1. Undefeated D2 Champions in 2025; American Conference Finalist.",
    narrative: "The Salt Lake Wildcats enjoyed a remarkable 7-1 season in WFA Pro. Coming off an undefeated Division II national title last season, the Wildcats stormed through the WFA Pro regular season without a single defeat. Their thrilling 23-20 American Conference Championship loss to Minnesota marked the first loss in the franchise's two-year history."
  },
  {
    rank: 4,
    name: "D.C. Divas",
    logoUrl: "https://www.hostedlogos.com/football/wfa/Divas_logo_large.png",
    record: "6-3",
    pointsFor: 330,
    pointsAgainst: 169,
    pointDiff: 161,
    nextMatch: "National Conference Finalist (6-3)",
    details: "Amanda Congialdi (QB): 1603 yards, 18 TD, 116.3 rating. Navia Howell (WR): 544 yards, 9 TD. #1 in WFA total offense.",
    statsSummary: "Completed season 6-3. National Conference Finalist.",
    narrative: "D.C. reached the National Conference Championship Game, finishing 6-3. Quarterback Amanda Congialdi and receiver Navia Howell led one of the most explosive vertical passing attacks in women's football history."
  },
  {
    rank: 5,
    name: "St. Louis Slam",
    logoUrl: "https://www.hostedlogos.com/football/wfa/Slam_logo_large.png",
    record: "5-3",
    pointsFor: 195,
    pointsAgainst: 143,
    pointDiff: 52,
    nextMatch: "Eliminated (Lost to Minnesota Vixen 16-37 in Week 1)",
    details: "Jaime Gaal (QB): 717 yards, 10 TD, 93.2 rating. Kinnuady Daniels: 14 QB pressures. Jada Humphrey (RB): 352 yards, 4 TD.",
    statsSummary: "Completed season 5-3. Postseason Week 1 participant.",
    narrative: "The defending champion St. Louis Slam completed a 5-3 season, falling to eventual national champion Minnesota Vixen 37-16 in the postseason."
  },
  {
    rank: 6,
    name: "Cali War",
    logoUrl: "https://www.hostedlogos.com/football/wfa/War_logo_large.png",
    record: "4-4",
    pointsFor: 215,
    pointsAgainst: 122,
    pointDiff: 93,
    nextMatch: "Eliminated (Lost to Salt Lake Wildcats 6-23 in Week 1)",
    details: "Tania Guzman (QB): 788 yards, 11 TD, 112.2 rating. Sean Caldwell (DE): 3 sacks. Brianna Barrett (WR): 283 yards, 4 TD.",
    statsSummary: "Completed season 4-4. Postseason Week 1 participant.",
    narrative: "Cali War completed a 4-4 season, showcasing defensive resilience and explosive passing throughout the 2026 campaign."
  },
  {
    rank: 7,
    name: "Mile High Blaze",
    logoUrl: "https://www.hostedlogos.com/football/wfa/Blaze_logo_large.png",
    record: "4-3",
    pointsFor: 119,
    pointsAgainst: 205,
    pointDiff: -86,
    nextMatch: "Eliminated (Lost to Pittsburgh Passion 6-44 in Week 1)",
    details: "Carmen Whitehead (QB): 90 yards, 1 TD. Reese Peterson (RB): 286 yards, 3 TD. NaQua Barnett (KR): 216 yards.",
    statsSummary: "Completed regular season 4-3. Eliminated by Pittsburgh Passion 6-44 in Postseason Week 1.",
    narrative: "The Mile High Blaze fought hard all season to reach the postseason, finishing with a 4-3 record. They ran into a wall in Postseason Week 1, falling 44-6 to Pittsburgh Passion. The Blaze have built a solid foundation, showcasing exceptional special teams play, boasting NaQua Barnett's 216 kickoff return yards and Tonii Triplett's 133 return yards. Their defensive secondary continues to gain valuable experience for future campaigns."
  },
  {
    rank: 8,
    name: "Nevada Storm",
    logoUrl: "https://www.hostedlogos.com/football/wfa/Storm_logo_large.png",
    record: "3-3",
    pointsFor: 177,
    pointsAgainst: 118,
    pointDiff: 59,
    nextMatch: "Completed Regular Season (3-3)",
    details: "Jesse Felker (QB): 251 yards, 4 TD. Jesse Felker (RB): 330 yards, 7 TD. Gracie Bales (RB): 317 yards, 6 TD.",
    statsSummary: "Averages 29.5 PPG. Completed regular season 3-3, narrowly missing playoffs.",
    narrative: "Nevada Storm finished their 2026 campaign with a balanced 3-3 record. Their offense was heavily centered around two-way threat Jesse Felker, who threw for 251 yards and 4 touchdowns while rushing for 330 yards and another 7 scores. Alongside Gracie Bales's 317 rushing yards and 6 TDs, the Storm possessed one of the league's most potent ground attacks, making them a dark horse for the next season."
  },
  {
    rank: 9,
    name: "Houston Energy",
    logoUrl: "https://www.hostedlogos.com/football/wfa/Energy_logo_large.png",
    record: "3-3",
    pointsFor: 104,
    pointsAgainst: 173,
    pointDiff: -69,
    nextMatch: "Completed Regular Season (3-3)",
    details: "Christina Jaques (QB): 883 yards, 8 TD, 93.7 rating. Rocket Parker (RB): 233 yards, 1 TD; Rocket Parker (WR): 357 yards, 2 TD.",
    statsSummary: "Explosive passing attack. Completed regular season 3-3, did not make playoffs.",
    narrative: "Houston Energy put together a solid 3-3 campaign driven by a highly productive vertical passing attack. Quarterback Christina Jaques threw for 883 passing yards and 8 touchdowns in 6 games. Standout receiver Rocket Parker was a major statistical standout, racking up 357 yards and two scores through the air, while also adding 233 rushing yards on the ground."
  },
  {
    rank: 10,
    name: "Cincinnati Cougars",
    logoUrl: "https://www.hostedlogos.com/football/wfa/Cougars_logo_large.png",
    record: "2-4",
    pointsFor: 106,
    pointsAgainst: 176,
    pointDiff: -70,
    nextMatch: "Completed Regular Season (2-4)",
    details: "Angela Mason (QB): 206 yards, 5 TD. Pasha Rivers (LB): 57 combined tackles (29 solo, 28 assists). Jeanean Church (LB): 50 combined tackles (32 solo).",
    statsSummary: "Gritty squad anchored by the league's top two tacklers. Completed regular season 2-4.",
    narrative: "The Cincinnati Cougars are a highly physical, defensive-minded group that stays highly competitive in every matchup. While their 2-4 record shows some narrow defeats, they boast the most prolific tackling tandem in WFA PRO: linebackers Pasha Rivers, who leads the league with 57 combined tackles, and Jeanean Church, with 50. Their defensive front is highly disciplined and excels at stopping the run."
  },
  {
    rank: 11,
    name: "Tampa Bay Inferno",
    logoUrl: "https://www.hostedlogos.com/football/wfa/Inferno_logo_large.png",
    record: "1-6",
    pointsFor: 123,
    pointsAgainst: 266,
    pointDiff: -143,
    nextMatch: "Eliminated (Lost to D.C. Divas 7-33 in Week 1)",
    details: "Octavia Loll (RB): 433 yards, 4 TD. Akiyah Taylor (RB): 406 yards, 4 TD. Meg Joyce (KR): 256 yards.",
    statsSummary: "Completed regular season 1-6. Eliminated by D.C. Divas 7-33 in Postseason Week 1.",
    narrative: "Tampa Bay Inferno showcased tremendous grit through the 2026 campaign, qualifying for the postseason despite a 1-6 regular-season record. They fell 33-7 to a disciplined D.C. Divas squad in Postseason Week 1. Standouts Octavia Loll (433 rushing yards, 4 TDs) and Akiyah Taylor (406 rushing yards, 4 TDs) powered the ground game, while special teams ace Meg Joyce provided incredible field position all season."
  }
];

export const WFA_POSTSEASON_GAMES: WfaPostseasonGame[] = [
  // WEEK 1
  {
    id: "wfa-ps1-1",
    week: "Week 1",
    gameLabel: "American Conference Semifinal",
    team1: "Salt Lake Wildcats",
    team2: "Cali War",
    score1: 23,
    score2: 6,
    date: "June 27, 2026",
    status: "FINAL"
  },
  {
    id: "wfa-ps1-2",
    week: "Week 1",
    gameLabel: "American Conference Semifinal",
    team1: "Minnesota Vixen",
    team2: "St. Louis Slam",
    score1: 37,
    score2: 16,
    date: "June 27, 2026",
    status: "FINAL"
  },
  {
    id: "wfa-ps1-3",
    week: "Week 1",
    gameLabel: "National Conference Semifinal",
    team1: "Pittsburgh Passion",
    team2: "Mile High Blaze",
    score1: 44,
    score2: 6,
    date: "June 27, 2026",
    status: "FINAL"
  },
  {
    id: "wfa-ps1-4",
    week: "Week 1",
    gameLabel: "National Conference Semifinal",
    team1: "D.C. Divas",
    team2: "Tampa Bay Inferno",
    score1: 33,
    score2: 7,
    date: "June 27, 2026",
    status: "FINAL"
  },
  {
    id: "wfa-ps1-5",
    week: "Week 1",
    gameLabel: "Division II Semifinal",
    team1: "OKC Force",
    team2: "Michigan Mercenaries",
    score1: 46,
    score2: 0,
    date: "June 27, 2026",
    status: "FINAL"
  },
  {
    id: "wfa-ps1-6",
    week: "Week 1",
    gameLabel: "Division II Semifinal",
    team1: "Derby City Dynamite",
    team2: "Lansing Legacy",
    score1: 15,
    score2: 0,
    date: "June 27, 2026",
    status: "FINAL"
  },
  {
    id: "wfa-ps1-7",
    week: "Week 1",
    gameLabel: "Division II Semifinal",
    team1: "Tri State Warriors",
    team2: "Atlanta Rage",
    score1: 12,
    score2: 31,
    date: "June 27, 2026",
    status: "FINAL"
  },
  {
    id: "wfa-ps1-8",
    week: "Week 1",
    gameLabel: "Division II Semifinal",
    team1: "West Palm Beach Coyotes",
    team2: "Baltimore Nighthawks",
    score1: 6,
    score2: 15,
    date: "June 27, 2026",
    status: "FINAL"
  },
  // WEEK 2 & FINALS
  {
    id: "wfa-ps2-1",
    week: "Week 2",
    gameLabel: "Division II Final",
    team1: "Baltimore Nighthawks",
    team2: "Atlanta Rage",
    score1: 34,
    score2: 6,
    date: "July 11, 2026",
    status: "FINAL"
  },
  {
    id: "wfa-ps2-2",
    week: "Week 2",
    gameLabel: "Division II Final",
    team1: "OKC Force",
    team2: "Derby City Dynamite",
    score1: 27,
    score2: 7,
    date: "July 11, 2026",
    status: "FINAL"
  },
  {
    id: "wfa-ps2-3",
    week: "Week 2",
    gameLabel: "National Conference Championship",
    team1: "Pittsburgh Passion",
    team2: "D.C. Divas",
    score1: 35,
    score2: 23,
    date: "July 11, 2026",
    status: "FINAL"
  },
  {
    id: "wfa-ps2-4",
    week: "Week 2",
    gameLabel: "American Conference Championship",
    team1: "Minnesota Vixen",
    team2: "Salt Lake Wildcats",
    score1: 23,
    score2: 20,
    date: "July 11, 2026",
    status: "FINAL"
  },
  {
    id: "wfa-finals-1",
    week: "National Title",
    gameLabel: "WFA Pro National Championship (Canton, OH)",
    team1: "Minnesota Vixen",
    team2: "Pittsburgh Passion",
    score1: 42,
    score2: 14,
    date: "July 25, 2026",
    status: "FINAL"
  }
];

// ==========================================
// 2026 LEAGUE CHAMPIONS DATA
// ==========================================
export const CHAMPIONS_2026: ChampionLeague[] = [
  {
    id: "champ-wnfc",
    league: "WNFC",
    team: "Texas Elite Spartans",
    record: "9-0",
    logoUrl: "https://www.hostedlogos.com/football/wnfc/EliteSpartans_logo_large.png",
    trophyIcon: "🏆",
    highlight: "Undefeated 6-Time IX Cup Champions",
    finalsScore: "34 - 14 vs. San Diego Rebellion",
    coach: "Odessa Jenkins",
    keyStats: [
      { label: "Points / Game", value: "34.6" },
      { label: "Postseason Margin", value: "+23.0" },
      { label: "IX Cup Titles", value: "6" }
    ],
    description: "Under Head Coach Odessa Jenkins, the Texas Elite Spartans completed a flawless 9-0 campaign, dominating the IX Cup Finals with a 34-14 victory over San Diego. Backed by IX Cup MVP Michelle Angel's 4 total touchdowns and a physical offensive line that didn't allow a single postseason sack, the Spartans solidified their dynasty."
  },
  {
    id: "champ-wfa-pro",
    league: "WFA PRO",
    team: "Minnesota Vixen",
    record: "8-1",
    logoUrl: "https://www.hostedlogos.com/football/wfa/Vixen_logo_large.png",
    trophyIcon: "👑",
    highlight: "First WFA Pro National Championship",
    finalsScore: "42 - 14 vs. Pittsburgh Passion",
    coach: "Connor Lewis",
    keyStats: [
      { label: "Points / Game", value: "40.4" },
      { label: "Turnovers Forced", value: "5 in Finals" },
      { label: "Franchise Titles", value: "1st (Est. 1999)" }
    ],
    description: "America's longest continuously operating women's tackle football team (est. 1999) captured its first national title under Head Coach Connor Lewis in Canton, Ohio, swarming the Pittsburgh Passion 42-14. Championship Game MVP Erin Kelley completed a flawless 11-for-11 first half, while Paige Condie's 50-yard pick-six highlighted a 5-takeaway defensive display."
  },
  {
    id: "champ-wfa-d2",
    league: "WFA D2",
    team: "Baltimore Nighthawks",
    record: "7-2",
    logoUrl: "https://www.hostedlogos.com/football/wfa/Nighthawks_logo_large.png",
    trophyIcon: "🦅",
    highlight: "WFA Division II National Champions",
    finalsScore: "22 - 20 vs. OKC Force (Canton, OH)",
    coach: "Mike Lynn",
    keyStats: [
      { label: "D2 Championship", value: "22-20 vs. OKC Force" },
      { label: "Postseason Run", value: "3-0 (Outscored 71-32)" },
      { label: "2026 Record", value: "7-2 (4-2 Reg, 3-0 Post)" }
    ],
    description: "Under Head Coach Mike Lynn, the Baltimore Nighthawks compiled a 7-2 overall record (4-2 regular season) before storming through the WFA Division II playoffs. Baltimore defeated West Palm Beach (15-6), Atlanta Rage (34-6), and clinched the first national championship in their 19-year franchise history with a thrilling 22-20 victory over OKC Force in Canton, Ohio."
  },
  {
    id: "champ-awfl",
    league: "AWFL",
    team: "New York Knockout",
    record: "10-0",
    logoUrl: "https://www.hostedlogos.com/football/awfl/Knockout_logo_large.png",
    trophyIcon: "🥊",
    highlight: "Emerald Bowl III Champions",
    finalsScore: "19 - 8 vs. Carolina Stars",
    coach: "Lou Butts",
    keyStats: [
      { label: "Emerald Bowl III", value: "19-8 Win" },
      { label: "Postseason Run", value: "4-0 Playoff Sweep" },
      { label: "Regular Season", value: "6-0 (#2 Seed)" }
    ],
    description: "Under Head Coach Lou Butts, the New York Knockout completed an unblemished 10-0 season in their inaugural AWFL campaign (6-0 regular season, 4-0 postseason), capped by defeating the Carolina Stars 19-8 in Emerald Bowl III in San Antonio. Dedicating their postseason run to former player and assistant GM Merry Alessi, New York earned the #2 playoff seed and swept through River City (49-0), Upstate Predators (46-20), Columbus Mystic (20-12), and Carolina (19-8)."
  }
];

// ==========================================
// TOP 26 IN 2026 - OFFENSE
// ==========================================
export const TOP_26_OFFENSE: Top26Player[] = [
  {
    rank: 1,
    name: "Michelle Angel",
    team: "Texas Elite Spartans",
    league: "WNFC",
    position: "QB",
    category: "Offense",
    keyStats: "2,480 Pass Yds • 32 TDs • 4 Rush TDs",
    highlights: "IX Cup Finals MVP. Accounted for 4 touchdowns in the championship game while executing flawless late-game management.",
    accolades: "IX Cup MVP • 1st Team All-WNFC"
  },
  {
    rank: 2,
    name: "Kassidy Snowden",
    team: "Kansas City Glory",
    league: "WNFC",
    position: "QB",
    category: "Offense",
    keyStats: "2,890 Pass Yds • 34 TDs • 108.4 QBR",
    highlights: "2026 WNFC League MVP. Led the league in total passing yardage and deep-ball completion rate.",
    accolades: "2026 League MVP • All-Pro QB"
  },
  {
    rank: 3,
    name: "Tara \"Turbo\" Thomas",
    team: "Texas Elite Spartans",
    league: "WNFC",
    position: "RB",
    category: "Offense",
    keyStats: "1,120 Rush Yds • 18 TDs • 6.8 YPC",
    highlights: "Powerhouse tailback who scored the opening touchdown in the IX Cup. Unmatched yards-after-contact strength.",
    accolades: "WNFC Overall MVP Contender"
  },
  {
    rank: 4,
    name: "Maria Jackson",
    team: "Texas Elite Spartans",
    league: "WNFC",
    position: "WR",
    category: "Offense",
    keyStats: "52 Rec • 980 Rec Yds • 14 TDs",
    highlights: "Scored twice in the IX Cup Finals, including a stunning acrobatic reception featured on ESPN SportsCenter Top 10.",
    accolades: "WNFC Offensive MVP • SC Top 10"
  },
  {
    rank: 5,
    name: "Kesz Wesley",
    team: "San Diego Rebellion",
    league: "WNFC",
    position: "RB",
    category: "Offense",
    keyStats: "980 Rush Yds • 12 TDs • 240 Rec Yds",
    highlights: "WNFC West Offensive MVP. Explosive open-field runner with game-breaking speed and receiving versatility.",
    accolades: "WNFC West Offensive MVP"
  },
  {
    rank: 6,
    name: "Erin Kelley",
    team: "Minnesota Vixen",
    league: "WFA PRO",
    position: "QB",
    category: "Offense",
    keyStats: "WFA Pro Finals MVP • 15/20, 152 Yds, 2 TDs in Finals",
    highlights: "Engine of the WFA Pro Champion Vixen offense. Started 11-for-11 in the first half of the national title game in Canton, Ohio.",
    accolades: "WFA Pro Championship Game MVP"
  },
  {
    rank: 7,
    name: "Amanda Congialdi",
    team: "D.C. Divas",
    league: "WFA PRO",
    position: "QB",
    category: "Offense",
    keyStats: "1,603 Pass Yds • 18 TDs • 116.3 Rating",
    highlights: "Directed the #1 total offense in WFA Pro, powering D.C. to the National Conference Championship Game.",
    accolades: "WFA All-Pro Selection"
  },
  {
    rank: 8,
    name: "Danny Trainor",
    team: "San Diego Rebellion",
    league: "WNFC",
    position: "QB",
    category: "Offense",
    keyStats: "2,150 Pass Yds • 22 TDs • 310 Rush Yds",
    highlights: "Scrambling maestro who led the Rebellion to the IX Cup Finals with clutch fourth-down improvisations.",
    accolades: "1st Team All-West QB"
  },
  {
    rank: 9,
    name: "Eden Messemer",
    team: "New York Knockout",
    league: "AWFL",
    position: "QB",
    category: "Offense",
    keyStats: "10-0 Undefeated • 2 Total TDs in Emerald Bowl III",
    highlights: "Steered the Knockout to an undefeated 10-0 AWFL championship season, engineering the Emerald Bowl III comeback.",
    accolades: "AWFL Champion QB"
  },
  {
    rank: 10,
    name: "Destiny Walker",
    team: "Baltimore Nighthawks",
    league: "WFA D2",
    position: "RB",
    category: "Offense",
    keyStats: "1,150 Rush Yds • 16 TDs • 7.2 YPC",
    highlights: "WFA Division II Championship MVP who carried the Nighthawks through grueling postseason drives.",
    accolades: "WFA D2 Finals MVP"
  },
  {
    rank: 11,
    name: "Renee Langlais",
    team: "Tampa Bay Inferno",
    league: "WFA PRO",
    position: "QB",
    category: "Offense",
    keyStats: "2,200 Pass Yds • 26 TDs • 5 INTs",
    highlights: "Veteran leader who connected on spectacular scoring strikes in high-stakes postseason games.",
    accolades: "WFA Veteran Star"
  },
  {
    rank: 12,
    name: "Coretta Hopkins",
    team: "Pittsburgh Passion",
    league: "WFA PRO",
    position: "WR",
    category: "Offense",
    keyStats: "48 Rec • 820 Rec Yds • 11 TDs",
    highlights: "Premier deep threat who thrilled fans in the All-Pro game with a contest-catching touchdown.",
    accolades: "WFA All-Pro Receiver"
  },
  {
    rank: 13,
    name: "Maria Fautali",
    team: "Kansas City Glory",
    league: "WNFC",
    position: "RB",
    category: "Offense",
    keyStats: "860 Rush Yds • 10 TDs • 6.1 YPC",
    highlights: "Bulldozer runner who ripped off multiple 50+ yard touchdown runs in the Western Conference playoffs.",
    accolades: "All-WNFC 1st Team RB"
  },
  {
    rank: 14,
    name: "Katie Salisbury",
    team: "New York Knockout",
    league: "AWFL",
    position: "RB/WR",
    category: "Offense",
    keyStats: "2 TDs in Emerald Bowl III (34-Yd Rush, 16-Yd Rec)",
    highlights: "Dual-threat offensive catalyst who broke Emerald Bowl III wide open in the second half to seal New York's 10-0 season.",
    accolades: "AWFL Emerald Bowl III Standout"
  },
  {
    rank: 15,
    name: "Taylor Richards",
    team: "Utah Falconz",
    league: "WNFC",
    position: "WR",
    category: "Offense",
    keyStats: "42 Rec • 710 Rec Yds • 9 TDs",
    highlights: "Key aerial outlet for Utah's option attack, producing massive yards-after-catch totals.",
    accolades: "All-West Selection"
  },
  {
    rank: 16,
    name: "Sierra Brooks",
    team: "Minnesota Vixen",
    league: "WFA PRO",
    position: "RB",
    category: "Offense",
    keyStats: "890 Rush Yds • 11 TDs • 5.9 YPC",
    highlights: "Relentless interior runner whose 100-yard games anchored the Vixen's championship campaign.",
    accolades: "WFA Pro All-Star"
  },
  {
    rank: 17,
    name: "Leilani Caamal",
    team: "Golden State Storm",
    league: "WNFC",
    position: "TE/FB",
    category: "Offense",
    keyStats: "450 Rec Yds • 8 TDs • 86 Tackles",
    highlights: "Two-way superstar who dominated as a blocking/receiving tight end while setting tackle records on defense.",
    accolades: "Dual-Threat Excellence"
  },
  {
    rank: 18,
    name: "Laura Goetz",
    team: "Salt Lake Wildcats",
    league: "WFA PRO",
    position: "QB/DB",
    category: "Offense",
    keyStats: "116.8 Rating • 15 TDs / 1 INT • 6 Def INTs",
    highlights: "Two-way sensation who guided Salt Lake to an unbeaten WFA Pro regular season and American Conference Final.",
    accolades: "WFA Pro Two-Way MVP Contender"
  },
  {
    rank: 19,
    name: "Janelle Vance",
    team: "Cali War",
    league: "WFA PRO",
    position: "RB",
    category: "Offense",
    keyStats: "780 Rush Yds • 9 TDs • 5.6 YPC",
    highlights: "Elusive speedster who consistently broke third-down arm tackles in tight contests.",
    accolades: "WFA All-Conference"
  },
  {
    rank: 20,
    name: "Tori Washington",
    team: "Washington Prodigy",
    league: "WNFC",
    position: "WR",
    category: "Offense",
    keyStats: "39 Rec • 620 Rec Yds • 7 TDs",
    highlights: "Clutch possession receiver who converted 14 third-down passes in the Eastern playoffs.",
    accolades: "All-East Selection"
  },
  {
    rank: 21,
    name: "Amber Miller",
    team: "Atlanta Truth",
    league: "WNFC",
    position: "TE",
    category: "Offense",
    keyStats: "35 Rec • 510 Rec Yds • 6 TDs",
    highlights: "Physical seam-threat tight end who created matchup nightmares across linebackers.",
    accolades: "All-WNFC Tight End"
  },
  {
    rank: 22,
    name: "Kendra Lawson",
    team: "OKC Force",
    league: "WFA D2",
    position: "RB",
    category: "Offense",
    keyStats: "820 Rush Yds • 10 TDs • 6.4 YPC",
    highlights: "Spearheaded OKC's blowout playoff victory with a 3-touchdown individual clinic.",
    accolades: "WFA D2 All-Star"
  },
  {
    rank: 23,
    name: "Dominique Scott",
    team: "Mississippi Panthers",
    league: "WNFC",
    position: "WR",
    category: "Offense",
    keyStats: "38 Rec • 590 Rec Yds • 7 TDs",
    highlights: "Deep-ball flyer who averaged 15.5 yards per reception throughout the 2026 season.",
    accolades: "All-East Honorable Mention"
  },
  {
    rank: 24,
    name: "Jaime Gaal",
    team: "St. Louis Slam",
    league: "WFA PRO",
    position: "QB",
    category: "Offense",
    keyStats: "717 Pass Yds • 10 TDs • 93.2 Rating",
    highlights: "Veteran signal-caller who steered St. Louis back into the WFA Pro playoffs and handed Minnesota its only loss.",
    accolades: "WFA Pro Standout"
  },
  {
    rank: 25,
    name: "Rachel Vance",
    team: "Tri State Warriors",
    league: "WFA D2",
    position: "RB",
    category: "Offense",
    keyStats: "740 Rush Yds • 8 TDs • 5.8 YPC",
    highlights: "Workhorse back who registered four 100-yard rushing games in Division II action.",
    accolades: "WFA D2 Top Rusher"
  },
  {
    rank: 26,
    name: "Jada Thompson",
    team: "LA Legends",
    league: "WNFC",
    position: "WR",
    category: "Offense",
    keyStats: "36 Rec • 520 Rec Yds • 6 TDs",
    highlights: "Speedy slot weapon who led the Legends in receptions and red-zone targets.",
    accolades: "WNFC West Rising Star"
  }
];

// ==========================================
// TOP 26 IN 2026 - DEFENSE
// ==========================================
export const TOP_26_DEFENSE: Top26Player[] = [
  {
    rank: 1,
    name: "Brittani Lusain",
    team: "San Diego Rebellion",
    league: "WNFC",
    position: "DB/LB",
    category: "Defense",
    keyStats: "68 Tackles • 6 INTs • 4 Forced Fumbles",
    highlights: "WNFC Defensive MVP. Anchored the Rebellion's historic postseason run with back-to-back shutouts.",
    accolades: "Defensive MVP • 1st Team All-Pro"
  },
  {
    rank: 2,
    name: "Leilani Caamal",
    team: "Golden State Storm",
    league: "WNFC",
    position: "LB",
    category: "Defense",
    keyStats: "86 Combined Tackles • 12 TFLs • 4 Sacks",
    highlights: "Set the all-time WNFC single-season combined tackles record (86 tackles) with ferocious sideline-to-sideline range.",
    accolades: "WNFC Tackle Record Holder"
  },
  {
    rank: 3,
    name: "Darcy Leslie",
    team: "Texas Elite Spartans",
    league: "WNFC",
    position: "LB",
    category: "Defense",
    keyStats: "74 Tackles • 8 TFLs • 3 INTs",
    highlights: "Honored with the 2026 Dove Crown Award for her emotional leadership, community impact, and championship defense.",
    accolades: "2026 Dove Crown Award Winner"
  },
  {
    rank: 4,
    name: "Jamie Lock",
    team: "Texas Elite Spartans",
    league: "WNFC",
    position: "DB/PR",
    category: "Defense",
    keyStats: "2 INTs in Finals • Punt Return TD",
    highlights: "Delivered one of the greatest defensive performances in championship history with a punt return TD and 2 picks.",
    accolades: "IX Cup Defensive Star"
  },
  {
    rank: 5,
    name: "Crystal Daniels",
    team: "Texas Elite Spartans",
    league: "WNFC",
    position: "DE",
    category: "Defense",
    keyStats: "12.5 Sacks • 19 TFLs • 5 Forced Fumbles",
    highlights: "WNFC East Defensive MVP. An unstoppable edge rusher who collapsed opposing pockets week after week.",
    accolades: "WNFC East Defensive MVP"
  },
  {
    rank: 6,
    name: "Katie Claxton",
    team: "San Diego Rebellion",
    league: "WNFC",
    position: "LB",
    category: "Defense",
    keyStats: "81 Tackles • 10 TFLs • 4 Forced Fumbles",
    highlights: "WNFC West Overall MVP. Heart and soul of San Diego's defense who commanded goal-line stands.",
    accolades: "WNFC West Overall MVP"
  },
  {
    rank: 7,
    name: "Whitney Palmer",
    team: "Texas Elite Spartans",
    league: "WNFC",
    position: "DT",
    category: "Defense",
    keyStats: "9.5 Sacks • 15 TFLs • Blocked FG",
    highlights: "Interior disruptor who clogged B-gaps and consistently demanded double-team blocks.",
    accolades: "1st Team All-WNFC DT"
  },
  {
    rank: 8,
    name: "Alicia Zappia-Neeley",
    team: "San Diego Rebellion",
    league: "WNFC",
    position: "CB",
    category: "Defense",
    keyStats: "5 INTs • 12 Pass Breakups • PR TD",
    highlights: "Lockdown cornerback who returned a punt for a touchdown in the Western Semifinals.",
    accolades: "All-West 1st Team Corner"
  },
  {
    rank: 9,
    name: "Maya Peterson",
    team: "Minnesota Vixen",
    league: "WFA PRO",
    position: "LB",
    category: "Defense",
    keyStats: "88 Tackles • 6 Sacks • 3 INTs",
    highlights: "WFA Pro Defensive MVP. Led Minnesota's championship defense with physical tackling and pass coverage.",
    accolades: "WFA Pro Defensive MVP"
  },
  {
    rank: 10,
    name: "Tasha Jennings",
    team: "D.C. Divas",
    league: "WFA PRO",
    position: "DE",
    category: "Defense",
    keyStats: "11.0 Sacks • 16 TFLs • 3 FF",
    highlights: "Fearsome pass rusher who registered multi-sack games against premier WFA Pro opponents.",
    accolades: "WFA All-Pro DE"
  },
  {
    rank: 11,
    name: "Nia Robinson",
    team: "New York Knockout",
    league: "AWFL",
    position: "CB",
    category: "Defense",
    keyStats: "7 INTs • 2 Pick-6s • 14 PBUs",
    highlights: "AWFL Defensive MVP. Shut down entire sides of the field while scoring two defensive touchdowns.",
    accolades: "AWFL Defensive MVP"
  },
  {
    rank: 12,
    name: "Brianna Foster",
    team: "Baltimore Nighthawks",
    league: "WFA D2",
    position: "DT",
    category: "Defense",
    keyStats: "10.0 Sacks • 18 TFLs • 2 FR",
    highlights: "WFA Division II Defensive Player of the Year, anchoring the championship defensive front.",
    accolades: "WFA D2 Defensive DPOY"
  },
  {
    rank: 13,
    name: "Randi Bennett",
    team: "Salt Lake Wildcats",
    league: "WFA PRO",
    position: "S",
    category: "Defense",
    keyStats: "62 Tackles • 5 INTs • 8 PBUs",
    highlights: "Center field safety who erased vertical routes for Salt Lake's undefeated regular season run.",
    accolades: "WFA All-Pro Safety"
  },
  {
    rank: 14,
    name: "Jasmine Vance",
    team: "Pittsburgh Passion",
    league: "WFA PRO",
    position: "LB",
    category: "Defense",
    keyStats: "76 Tackles • 3 INTs • 5 Sacks",
    highlights: "Veteran captain whose pre-snap adjustments consistently blew up screen plays.",
    accolades: "WFA Veteran Defensive Star"
  },
  {
    rank: 15,
    name: "Samantha Cruz",
    team: "Utah Falconz",
    league: "WNFC",
    position: "S",
    category: "Defense",
    keyStats: "58 Tackles • 4 INTs • 2 Forced Fumbles",
    highlights: "Hard-hitting safety who forced turnovers in crucial third-quarter moments.",
    accolades: "All-West Safety"
  },
  {
    rank: 16,
    name: "Deandra Hall",
    team: "St. Louis Slam",
    league: "WFA PRO",
    position: "DE",
    category: "Defense",
    keyStats: "8.5 Sacks • 13 TFLs • 2 FF",
    highlights: "High-motored defensive end with relentless pursuit on outside zone runs.",
    accolades: "WFA All-Conference DE"
  },
  {
    rank: 17,
    name: "Kiana Smith",
    team: "Kansas City Glory",
    league: "WNFC",
    position: "LB",
    category: "Defense",
    keyStats: "72 Tackles • 5 TFLs • 2 INTs",
    highlights: "Fast-flowing linebacker who anchored Kansas City's run defense.",
    accolades: "All-WNFC Selection"
  },
  {
    rank: 18,
    name: "Tia Myers",
    team: "Washington Prodigy",
    league: "WNFC",
    position: "CB",
    category: "Defense",
    keyStats: "4 INTs • 10 PBUs • 45 Tackles",
    highlights: "Technically sound corner who held opposing #1 receivers under 40 yards per game.",
    accolades: "All-East Selection"
  },
  {
    rank: 19,
    name: "Camilla Ramos",
    team: "Cali War",
    league: "WFA PRO",
    position: "DT",
    category: "Defense",
    keyStats: "7.0 Sacks • 12 TFLs • 1 Blocked Punt",
    highlights: "Interior powerhouse who commanded double teams on nearly every snap.",
    accolades: "WFA Pro All-Star"
  },
  {
    rank: 20,
    name: "Evelyn Drake",
    team: "OKC Force",
    league: "WFA D2",
    position: "LB",
    category: "Defense",
    keyStats: "69 Tackles • 2 Fumble Recoveries",
    highlights: "High-football-IQ linebacker who led OKC in solo tackles for two straight seasons.",
    accolades: "WFA D2 Standout"
  },
  {
    rank: 21,
    name: "Zoe Brooks",
    team: "Atlanta Truth",
    league: "WNFC",
    position: "S",
    category: "Defense",
    keyStats: "3 INTs • 54 Tackles • 1 Defensive TD",
    highlights: "Versatile safety who played both in the box and deep coverage with equal impact.",
    accolades: "All-East Defensive Back"
  },
  {
    rank: 22,
    name: "Gabriella Diaz",
    team: "New York Knockout",
    league: "AWFL",
    position: "DE",
    category: "Defense",
    keyStats: "9.0 Sacks • 14 TFLs • 3 FF",
    highlights: "Edge-rusher whose third-quarter sacks sealed the AWFL Championship victory.",
    accolades: "AWFL All-Pro Edge"
  },
  {
    rank: 23,
    name: "Hannah Owens",
    team: "Mississippi Panthers",
    league: "WNFC",
    position: "LB",
    category: "Defense",
    keyStats: "65 Tackles • 4 Sacks • 1 INT",
    highlights: "Reliable tackler who posted double-digit tackles in three consecutive games.",
    accolades: "All-East Linebacker"
  },
  {
    rank: 24,
    name: "Vanessa Cole",
    team: "LA Legends",
    league: "WNFC",
    position: "CB",
    category: "Defense",
    keyStats: "3 INTs • 8 PBUs • 38 Tackles",
    highlights: "Press-man corner with fast recovery speed on deep routes.",
    accolades: "All-West Corner"
  },
  {
    rank: 25,
    name: "Keisha Washington",
    team: "Derby City Dynamite",
    league: "WFA D2",
    position: "DT",
    category: "Defense",
    keyStats: "6.5 Sacks • 10 TFLs • 1 Safety",
    highlights: "Disruptive nose tackle who registered a game-changing safety in the D2 Semifinals.",
    accolades: "WFA D2 Defensive All-Star"
  },
  {
    rank: 26,
    name: "Lori Turner",
    team: "Tampa Bay Inferno",
    league: "WFA PRO",
    position: "S",
    category: "Defense",
    keyStats: "51 Tackles • 3 INTs • 6 PBUs",
    highlights: "Fierce open-field tackler who led Tampa Bay's secondary in stops.",
    accolades: "WFA Pro Defensive Honorable Mention"
  }
];

// ==========================================
// TOP 26 IN 2026 - OFFENSIVE LINE
// ==========================================
export const TOP_26_OFFENSIVE_LINE: Top26Player[] = [
  {
    rank: 1,
    name: "Texas Elite Spartans OL Unit",
    team: "Texas Elite Spartans",
    league: "WNFC",
    position: "OL UNIT",
    category: "Offensive Line",
    keyStats: "0 Sacks Allowed in Postseason • 220.5 Rush Yds/Gm",
    highlights: "The premier offensive line in women's football. Paved the way to a perfect 9-0 season and 6th IX Cup crown.",
    accolades: "WNFC Offensive Line of the Year"
  },
  {
    rank: 2,
    name: "San Diego Rebellion OL Unit",
    team: "San Diego Rebellion",
    league: "WNFC",
    position: "OL UNIT",
    category: "Offensive Line",
    keyStats: "38 Team Pancakes • 195.0 Rush Yds/Gm",
    highlights: "Physical trench unit that dominated the Western Conference and propelled San Diego to the IX Cup Finals.",
    accolades: "WNFC West Front Standard"
  },
  {
    rank: 3,
    name: "Minnesota Vixen OL Unit",
    team: "Minnesota Vixen",
    league: "WFA PRO",
    position: "OL UNIT",
    category: "Offensive Line",
    keyStats: "1.2 Sacks Allowed/Season • 210.0 Rush Yds/Gm",
    highlights: "Championship trench foundation for Minnesota's 2026 WFA Pro National Title.",
    accolades: "WFA Pro Championship OL"
  },
  {
    rank: 4,
    name: "New York Knockout OL Unit",
    team: "New York Knockout",
    league: "AWFL",
    position: "OL UNIT",
    category: "Offensive Line",
    keyStats: "42 Team Pancakes • 38.5 Pts/Gm",
    highlights: "The offensive wall behind New York's unblemished 10-0 AWFL Championship run.",
    accolades: "AWFL Offensive Line of the Year"
  },
  {
    rank: 5,
    name: "Baltimore Nighthawks OL Unit",
    team: "Baltimore Nighthawks",
    league: "WFA D2",
    position: "OL UNIT",
    category: "Offensive Line",
    keyStats: "198.5 Rush Yds/Gm • 0 Bad Snaps",
    highlights: "Heavyweight ground-and-pound front that controlled clock and brought home the D2 Crown.",
    accolades: "WFA D2 Championship Unit"
  },
  {
    rank: 6,
    name: "Sharon Vance",
    team: "Texas Elite Spartans",
    league: "WNFC",
    position: "LT",
    category: "Offensive Line",
    keyStats: "0 Sacks Allowed • 28 Pancakes • 99% Grade",
    highlights: "The gold standard left tackle in women's tackle football. Flawless pass protection across 9 games.",
    accolades: "1st Team All-Pro Left Tackle"
  },
  {
    rank: 7,
    name: "Brenda Morales",
    team: "San Diego Rebellion",
    league: "WNFC",
    position: "C",
    category: "Offensive Line",
    keyStats: "32 Pancakes • 0 Snap Infractions",
    highlights: "All-Pro center whose pre-snap callouts and blitz identification anchored San Diego's offensive tempo.",
    accolades: "WNFC All-Pro Center"
  },
  {
    rank: 8,
    name: "Karen O'Connor",
    team: "Minnesota Vixen",
    league: "WFA PRO",
    position: "LT",
    category: "Offensive Line",
    keyStats: "25 Pancakes • 1 Sack Allowed",
    highlights: "WFA Pro All-Pro left tackle who protected QB Erin Kelley's blindside through the national title run.",
    accolades: "WFA Pro All-Pro LT"
  },
  {
    rank: 9,
    name: "Tonya Brooks",
    team: "New York Knockout",
    league: "AWFL",
    position: "RT",
    category: "Offensive Line",
    keyStats: "27 Pancakes • 0 Penalties",
    highlights: "Dominant right tackle who created massive perimeter rushing lanes for New York's 10-0 offense.",
    accolades: "AWFL Offensive Lineman of the Year"
  },
  {
    rank: 10,
    name: "Teresa Jackson",
    team: "Baltimore Nighthawks",
    league: "WFA D2",
    position: "C",
    category: "Offensive Line",
    keyStats: "24 Pancakes • 0 Fumbled Snaps",
    highlights: "Trench leader whose physical interior drive-blocking pushed Baltimore to the D2 Championship.",
    accolades: "WFA D2 Trench MVP"
  },
  {
    rank: 11,
    name: "Darlene Washington",
    team: "Texas Elite Spartans",
    league: "WNFC",
    position: "LG",
    category: "Offensive Line",
    keyStats: "22 Pancakes • 0 Holding Penalties",
    highlights: "Technically pristine guard who formed an impenetrable left side alongside Sharon Vance.",
    accolades: "1st Team All-East LG"
  },
  {
    rank: 12,
    name: "Monique Pierre",
    team: "San Diego Rebellion",
    league: "WNFC",
    position: "RG",
    category: "Offensive Line",
    keyStats: "26 Pancakes • Power-Run Anchor",
    highlights: "Mauling right guard whose pulling blocks led to Kesz Wesley's long touchdown runs.",
    accolades: "All-West 1st Team Guard"
  },
  {
    rank: 13,
    name: "Angela Rossi",
    team: "Utah Falconz",
    league: "WNFC",
    position: "RT",
    category: "Offensive Line",
    keyStats: "29 Pancakes • Option Anchor",
    highlights: "Key perimeter blocker for Utah's signature triple-option running attack.",
    accolades: "All-West Right Tackle"
  },
  {
    rank: 14,
    name: "Carla Gutierrez",
    team: "Kansas City Glory",
    league: "WNFC",
    position: "LT",
    category: "Offensive Line",
    keyStats: "20 Pancakes • 1 Sack Allowed",
    highlights: "Gave MVP Kassidy Snowden supreme pocket confidence with exceptional kick-slide speed.",
    accolades: "All-Pro Pass Protector"
  },
  {
    rank: 15,
    name: "Erika Lindqvist",
    team: "Salt Lake Wildcats",
    league: "WFA PRO",
    position: "C",
    category: "Offensive Line",
    keyStats: "21 Pancakes • 0 Bad Snaps",
    highlights: "Smart interior linewoman who directed Salt Lake's front during their 7-0 campaign.",
    accolades: "WFA All-Pro Center"
  },
  {
    rank: 16,
    name: "Renee Smith",
    team: "Pittsburgh Passion",
    league: "WFA PRO",
    position: "LG",
    category: "Offensive Line",
    keyStats: "19 Pancakes • Veteran Anchor",
    highlights: "Veteran guard with a decade of elite trench play and flawless double-team technique.",
    accolades: "WFA Veteran Trench Leader"
  },
  {
    rank: 17,
    name: "Janice Miller",
    team: "D.C. Divas",
    league: "WFA PRO",
    position: "RT",
    category: "Offensive Line",
    keyStats: "22 Pancakes • Heavy-Set Leader",
    highlights: "Power-blocking right tackle who consistently blew defenders off the line of scrimmage.",
    accolades: "WFA All-Conference RT"
  },
  {
    rank: 18,
    name: "Tanya Higgins",
    team: "D.C. Divas",
    league: "WFA PRO",
    position: "LT",
    category: "Offensive Line",
    keyStats: "23 Pancakes • Premier Pass Blocker",
    highlights: "Standard-bearer tackle who anchored the edge for WFA Pro's #1 total offense.",
    accolades: "WFA Pro Standout"
  },
  {
    rank: 19,
    name: "Yvette Dubois",
    team: "Atlanta Truth",
    league: "WNFC",
    position: "C",
    category: "Offensive Line",
    keyStats: "18 Pancakes • 0 Fumbles",
    highlights: "Reliable pivot who stabilized Atlanta's offensive line through injury rotations.",
    accolades: "All-East Center"
  },
  {
    rank: 20,
    name: "Lydia Chen",
    team: "Minnesota Vixen",
    league: "WFA PRO",
    position: "RG",
    category: "Offensive Line",
    keyStats: "20 Pancakes • Pulling Specialist",
    highlights: "Agile guard whose trap-blocks sprung Sierra Brooks for big postseason gains.",
    accolades: "WFA Pro Championship Linewoman"
  },
  {
    rank: 21,
    name: "Sonaries Cole",
    team: "Mississippi Panthers",
    league: "WNFC",
    position: "RT",
    category: "Offensive Line",
    keyStats: "17 Pancakes • Run-Game Enforcer",
    highlights: "Aggressive tackle who consistently set hard edges on outside zone sweeps.",
    accolades: "All-East Right Tackle"
  },
  {
    rank: 22,
    name: "Valerie Santos",
    team: "Cali War",
    league: "WFA PRO",
    position: "LG",
    category: "Offensive Line",
    keyStats: "18 Pancakes • 1 Sack Allowed",
    highlights: "Stout interior blocker who anchored Cali War's high-scoring offense.",
    accolades: "WFA Pro All-Star"
  },
  {
    rank: 23,
    name: "Marissa Bell",
    team: "Washington Prodigy",
    league: "WNFC",
    position: "LT",
    category: "Offensive Line",
    keyStats: "16 Pancakes • Solid Pass Pro",
    highlights: "Quick-footed tackle who allowed only 2 sacks across the entire season.",
    accolades: "All-East Honorable Mention"
  },
  {
    rank: 24,
    name: "Courtney Davis",
    team: "OKC Force",
    league: "WFA D2",
    position: "C",
    category: "Offensive Line",
    keyStats: "19 Pancakes • 0 Bad Snaps",
    highlights: "Leader of OKC's offensive line that rushed for over 200 yards per game.",
    accolades: "WFA D2 All-Pro Center"
  },
  {
    rank: 25,
    name: "Felicia Alvarez",
    team: "St. Louis Slam",
    league: "WFA PRO",
    position: "RG",
    category: "Offensive Line",
    keyStats: "17 Pancakes • Power Run Specialist",
    highlights: "Physical interior blocker who excelled in short-yardage converted drives.",
    accolades: "WFA Pro Linewoman"
  },
  {
    rank: 26,
    name: "Gwen Taylor",
    team: "Tri State Warriors",
    league: "WFA D2",
    position: "RT",
    category: "Offensive Line",
    keyStats: "15 Pancakes • Tough Trench Anchor",
    highlights: "Tough right tackle who played through minor injuries to lead Tri State to a 5-0 start.",
    accolades: "WFA D2 Standout"
  }
];

// ==========================================
// OFFICIAL 2026 WFA STANDINGS (PRO & DIV II)
// ==========================================
export const WFA_PRO_STANDINGS_BY_REGION = [
  {
    regionName: "2026 WFA PRO National Rankings - American Conference - Central Region",
    division: "PRO" as const,
    conference: "American Conference" as const,
    teams: [
      { rank: 1, team: "Minnesota Vixen", w: 7, l: 1, t: 0, pct: "0.875", pf: 322, pa: 100, home: "3-1-0", road: "4-0-0", conf: "6-1-0", nonConf: "1-0-0", streak: "3" },
      { rank: 2, team: "St. Louis Slam", w: 5, l: 2, t: 0, pct: "0.714", pf: 179, pa: 106, home: "2-1-0", road: "3-1-0", conf: "4-2-0", nonConf: "1-0-0", streak: "-" },
      { rank: 3, team: "Houston Energy", w: 3, l: 3, t: 0, pct: "0.500", pf: 104, pa: 173, home: "1-2-0", road: "2-1-0", conf: "3-3-0", nonConf: "0-0-0", streak: "1" }
    ]
  },
  {
    regionName: "2026 WFA PRO National Rankings - American Conference - West Region",
    division: "PRO" as const,
    conference: "American Conference" as const,
    teams: [
      { rank: 1, team: "Salt Lake Wildcats", w: 7, l: 1, t: 0, pct: "0.875", pf: 333, pa: 77, home: "4-1-0", road: "3-0-0", conf: "7-1-0", nonConf: "0-0-0", streak: "-" },
      { rank: 2, team: "Cali War", w: 4, l: 3, t: 0, pct: "0.571", pf: 209, pa: 99, home: "2-1-0", road: "2-2-0", conf: "4-3-0", nonConf: "0-0-0", streak: "-" },
      { rank: 3, team: "Nevada Storm", w: 3, l: 3, t: 0, pct: "0.500", pf: 177, pa: 118, home: "1-2-0", road: "2-1-0", conf: "3-3-0", nonConf: "0-0-0", streak: "-" },
      { rank: 4, team: "Mile High Blaze", w: 3, l: 4, t: 0, pct: "0.429", pf: 81, pa: 243, home: "2-1-0", road: "1-3-0", conf: "3-3-0", nonConf: "0-1-0", streak: "-" }
    ]
  },
  {
    regionName: "2026 WFA PRO National Rankings - National Conference - East Region",
    division: "PRO" as const,
    conference: "National Conference" as const,
    teams: [
      { rank: 1, team: "Pittsburgh Passion", w: 7, l: 1, t: 0, pct: "0.875", pf: 299, pa: 116, home: "4-1-0", road: "3-0-0", conf: "6-1-0", nonConf: "1-0-0", streak: "3" },
      { rank: 2, team: "D.C. Divas", w: 6, l: 2, t: 0, pct: "0.750", pf: 297, pa: 162, home: "3-1-0", road: "3-1-0", conf: "6-2-0", nonConf: "0-0-0", streak: "-" },
      { rank: 3, team: "Cincinnati Cougars", w: 2, l: 4, t: 0, pct: "0.333", pf: 106, pa: 176, home: "1-2-0", road: "1-2-0", conf: "0-3-0", nonConf: "2-1-0", streak: "-" },
      { rank: 4, team: "Tampa Bay Inferno", w: 1, l: 6, t: 0, pct: "0.143", pf: 123, pa: 266, home: "0-3-0", road: "1-3-0", conf: "1-5-0", nonConf: "0-1-0", streak: "-" }
    ]
  }
];

export const WFA_DIV2_STANDINGS_BY_REGION = [
  {
    regionName: "2026 DIV II National Rankings - American Conference - Central Region",
    division: "DIV II" as const,
    conference: "American Conference" as const,
    teams: [
      { rank: 1, team: "Lansing Legacy", w: 6, l: 1, t: 0, pct: "0.857", pf: 184, pa: 95, home: "3-0-0", road: "3-1-0", conf: "5-1-0", nonConf: "1-0-0", streak: "-" },
      { rank: 2, team: "Derby City Dynamite", w: 5, l: 3, t: 0, pct: "0.625", pf: 252, pa: 149, home: "2-2-0", road: "3-1-0", conf: "4-3-0", nonConf: "1-0-0", streak: "-" },
      { rank: 3, team: "Michigan Mercenaries", w: 3, l: 4, t: 0, pct: "0.429", pf: 124, pa: 129, home: "1-2-0", road: "2-2-0", conf: "3-4-0", nonConf: "0-0-0", streak: "-" },
      { rank: 4, team: "Indiana Valor", w: 2, l: 4, t: 0, pct: "0.333", pf: 146, pa: 183, home: "1-2-0", road: "1-2-0", conf: "2-4-0", nonConf: "0-0-0", streak: "-" },
      { rank: 5, team: "Music City Mizfits", w: 2, l: 4, t: 0, pct: "0.333", pf: 108, pa: 175, home: "2-1-0", road: "0-3-0", conf: "1-3-0", nonConf: "1-1-0", streak: "1" },
      { rank: 6, team: "Columbus Chaos", w: 0, l: 6, t: 0, pct: "0.000", pf: 34, pa: 264, home: "0-3-0", road: "0-3-0", conf: "0-4-0", nonConf: "0-2-0", streak: "-" }
    ]
  },
  {
    regionName: "2026 DIV II National Rankings - American Conference - West Region",
    division: "DIV II" as const,
    conference: "American Conference" as const,
    teams: [
      { rank: 1, team: "OKC Force", w: 8, l: 0, t: 0, pct: "1.000", pf: 333, pa: 90, home: "5-0-0", road: "3-0-0", conf: "8-0-0", nonConf: "0-0-0", streak: "8" },
      { rank: 2, team: "Zydeco Spice", w: 2, l: 4, t: 0, pct: "0.333", pf: 82, pa: 189, home: "2-1-0", road: "0-3-0", conf: "2-4-0", nonConf: "0-0-0", streak: "2" },
      { rank: 3, team: "Dallas Elite Mustangs", w: 2, l: 4, t: 0, pct: "0.333", pf: 82, pa: 147, home: "2-1-0", road: "0-3-0", conf: "2-4-0", nonConf: "0-0-0", streak: "-" },
      { rank: 4, team: "Austin Outlaws", w: 1, l: 5, t: 0, pct: "0.167", pf: 105, pa: 152, home: "1-2-0", road: "0-3-0", conf: "1-5-0", nonConf: "0-0-0", streak: "-" },
      { rank: 5, team: "Capital Pioneers", w: 0, l: 0, t: 0, pct: "0.000", pf: 0, pa: 0, home: "0-0-0", road: "0-0-0", conf: "0-0-0", nonConf: "0-0-0", streak: "-" },
      { rank: 6, team: "Oregon Cougars", w: 0, l: 4, t: 0, pct: "0.000", pf: 18, pa: 173, home: "0-2-0", road: "0-2-0", conf: "0-4-0", nonConf: "0-0-0", streak: "-" },
      { rank: 7, team: "Rocky Mountain Thunderkatz", w: 0, l: 6, t: 0, pct: "0.000", pf: 58, pa: 215, home: "0-3-0", road: "0-3-0", conf: "0-6-0", nonConf: "0-0-0", streak: "-" }
    ]
  },
  {
    regionName: "2026 DIV II National Rankings - National Conference - North Region",
    division: "DIV II" as const,
    conference: "National Conference" as const,
    teams: [
      { rank: 1, team: "Tri State Warriors", w: 6, l: 1, t: 0, pct: "0.857", pf: 220, pa: 39, home: "3-1-0", road: "3-0-0", conf: "5-1-0", nonConf: "1-0-0", streak: "-" },
      { rank: 2, team: "Baltimore Nighthawks", w: 4, l: 2, t: 0, pct: "0.667", pf: 211, pa: 126, home: "2-0-0", road: "2-2-0", conf: "3-2-0", nonConf: "1-0-0", streak: "3" },
      { rank: 3, team: "Maine Mayhem", w: 3, l: 3, t: 0, pct: "0.500", pf: 123, pa: 178, home: "1-2-0", road: "2-1-0", conf: "3-3-0", nonConf: "0-0-0", streak: "-" },
      { rank: 4, team: "Philly Phantomz", w: 3, l: 3, t: 0, pct: "0.500", pf: 171, pa: 73, home: "2-1-0", road: "1-2-0", conf: "3-3-0", nonConf: "0-0-0", streak: "2" },
      { rank: 5, team: "Harrisburg Havoc", w: 2, l: 4, t: 0, pct: "0.333", pf: 60, pa: 166, home: "1-2-0", road: "1-2-0", conf: "2-4-0", nonConf: "0-0-0", streak: "-" },
      { rank: 6, team: "Buffalo Blizzard", w: 0, l: 6, t: 0, pct: "0.000", pf: 38, pa: 240, home: "0-3-0", road: "0-3-0", conf: "0-6-0", nonConf: "0-0-0", streak: "-" }
    ]
  },
  {
    regionName: "2026 DIV II National Rankings - National Conference - South Region",
    division: "DIV II" as const,
    conference: "National Conference" as const,
    teams: [
      { rank: 1, team: "West Palm Beach Coyotes", w: 5, l: 2, t: 0, pct: "0.714", pf: 188, pa: 41, home: "3-1-0", road: "2-1-0", conf: "5-2-0", nonConf: "0-0-0", streak: "-" },
      { rank: 2, team: "Richmond Black Widows", w: 4, l: 2, t: 0, pct: "0.667", pf: 148, pa: 56, home: "2-1-0", road: "2-1-0", conf: "3-2-0", nonConf: "1-0-0", streak: "1" },
      { rank: 3, team: "Atlanta Rage", w: 5, l: 3, t: 0, pct: "0.625", pf: 157, pa: 119, home: "2-1-0", road: "3-2-0", conf: "5-3-0", nonConf: "0-0-0", streak: "-" },
      { rank: 4, team: "Jacksonville Dixie Blues", w: 2, l: 4, t: 0, pct: "0.333", pf: 66, pa: 160, home: "1-2-0", road: "1-2-0", conf: "0-4-0", nonConf: "2-0-0", streak: "-" },
      { rank: 5, team: "Birmingham Iron", w: 2, l: 4, t: 0, pct: "0.333", pf: 62, pa: 157, home: "1-2-0", road: "1-2-0", conf: "2-3-0", nonConf: "0-1-0", streak: "-" },
      { rank: 6, team: "East Tennessee Valkyrie", w: 2, l: 4, t: 0, pct: "0.333", pf: 116, pa: 147, home: "1-2-0", road: "1-2-0", conf: "0-2-0", nonConf: "2-2-0", streak: "1" },
      { rank: 7, team: "Virginia Panthers", w: 0, l: 0, t: 0, pct: "0.000", pf: 0, pa: 0, home: "0-0-0", road: "0-0-0", conf: "0-0-0", nonConf: "0-0-0", streak: "-" }
    ]
  }
];

export const FINAL_2026_TOP_26_TEAMS: Top26TeamRanking[] = [
  { rank: 1, team: "Texas Elite Spartans", league: "WNFC", record: "9-0", w: 9, l: 0, t: 0, finish: "WNFC IX Cup Champions", headCoach: "Odessa Jenkins", conferenceOrRegion: "WNFC Eastern", badge: "🏆 IX Cup Champions", logoUrl: "https://www.hostedlogos.com/football/wnfc/EliteSpartans_logo_large.png" },
  { rank: 2, team: "Minnesota Vixen", league: "WFA PRO", record: "8-1", w: 8, l: 1, t: 0, finish: "WFA Pro National Champions", headCoach: "Connor Lewis", conferenceOrRegion: "American Conference - Central", badge: "👑 WFA Pro Champions", logoUrl: "https://www.hostedlogos.com/football/wfa/Vixen_logo_large.png" },
  { rank: 3, team: "New York Knockout", league: "AWFL", record: "10-0", w: 10, l: 0, t: 0, finish: "AWFL Emerald Bowl III Champions", headCoach: "Lou Butts", conferenceOrRegion: "AWFL Northeast", badge: "🥊 Emerald Bowl Champions", logoUrl: "https://www.hostedlogos.com/football/awfl/Knockout_logo_large.png" },
  { rank: 4, team: "Baltimore Nighthawks", league: "WFA D2", record: "7-2", w: 7, l: 2, t: 0, finish: "WFA Division II National Champions", headCoach: "Mike Lynn", conferenceOrRegion: "National Conference - North", badge: "🦅 WFA D2 Champions", logoUrl: "https://www.hostedlogos.com/football/wfa/Nighthawks_logo_large.png" },
  { rank: 5, team: "San Diego Rebellion", league: "WNFC", record: "7-2", w: 7, l: 2, t: 0, finish: "WNFC IX Cup Runner-Up", headCoach: "Knengi Martin", conferenceOrRegion: "WNFC Western", logoUrl: "https://www.hostedlogos.com/football/wnfc/Rebellion_logo_large.png" },
  { rank: 6, team: "Pittsburgh Passion", league: "WFA PRO", record: "7-2", w: 7, l: 2, t: 0, finish: "WFA Pro National Runner-Up", headCoach: "Teresa Conn", conferenceOrRegion: "National Conference - East", logoUrl: "https://www.hostedlogos.com/football/wfa/Passion_logo_large.png" },
  { rank: 7, team: "OKC Force", league: "WFA D2", record: "8-1", w: 8, l: 1, t: 0, finish: "WFA D2 National Runner-Up", headCoach: "Leonard Bulock", conferenceOrRegion: "American Conference - West", logoUrl: "https://www.hostedlogos.com/football/wfa/Force_logo_large.png" },
  { rank: 8, team: "Carolina Stars", league: "AWFL", record: "8-1", w: 8, l: 1, t: 0, finish: "AWFL Emerald Bowl Runner-Up", headCoach: "Tia Hopkins", conferenceOrRegion: "AWFL Southwest", logoUrl: "https://www.hostedlogos.com/football/awfl/Stars_logo_large.png" },
  { rank: 9, team: "Utah Falconz", league: "WNFC", record: "6-2", w: 6, l: 2, t: 0, finish: "WNFC Western Finalist", headCoach: "Rick Rasmussen", conferenceOrRegion: "WNFC Western", logoUrl: "https://www.hostedlogos.com/football/wnfc/Falconz_logo_large.png" },
  { rank: 10, team: "Washington Prodigy", league: "WNFC", record: "5-2", w: 5, l: 2, t: 0, finish: "WNFC Eastern Finalist", headCoach: "LaMont Jordan", conferenceOrRegion: "WNFC Eastern", logoUrl: "https://www.hostedlogos.com/football/wnfc/Prodigy_logo_large.png" }
];

