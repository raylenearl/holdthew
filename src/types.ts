export interface Top26TeamRanking {
  rank: number;
  team: string;
  league: "WNFC" | "WFA PRO" | "WFA D2" | "AWFL";
  record: string;
  w: number;
  l: number;
  t: number;
  finish: string;
  headCoach: string;
  conferenceOrRegion: string;
  badge?: string;
  logoUrl?: string;
}

export interface ChampionLeague {
  id: string;
  league: "WNFC" | "WFA PRO" | "WFA D2" | "AWFL";
  team: string;
  record: string;
  logoUrl: string;
  trophyIcon: string;
  highlight: string;
  keyStats: { label: string; value: string }[];
  description: string;
  coach: string;
  finalsScore: string;
}

export interface Top26Player {
  rank: number;
  name: string;
  team: string;
  league: "WNFC" | "WFA PRO" | "WFA D2" | "AWFL";
  position: string;
  category: "Offense" | "Defense" | "Offensive Line";
  keyStats: string;
  highlights: string;
  accolades?: string;
  photoUrl?: string;
}

export interface Team {
  name: string;
  logoUrl?: string;
  seed?: number;
  conference?: string;
}

export interface PlayoffGame {
  id: string;
  round: string;
  conference: string;
  team1: Team;
  team2: Team;
  score1: number;
  score2: number;
  winner: string;
  recapTitle?: string;
  recapSubtitle?: string;
  recapText?: string;
  date?: string;
}

export interface WfaPostseasonGame {
  id: string;
  week: "Week 1" | "Week 2" | "National Title";
  gameLabel: string;
  team1: string;
  team2: string;
  score1?: number;
  score2?: number;
  date: string;
  status: "FINAL" | "SCHEDULED";
}

export interface MvpCandidate {
  id: string;
  name: string;
  team: string;
  logoUrl: string;
  position: string;
  category: "Offense" | "Defense";
  statsSummary: string;
  narrative: string;
  keyStats: {
    label: string;
    value: string | number;
    percentOfMax: number; // For rendering visual bar scales
  }[];
}

export interface WfaTeam {
  rank: number;
  name: string;
  logoUrl: string;
  record: string;
  pointsFor: number;
  pointsAgainst: number;
  pointDiff: number;
  nextMatch: string;
  details: string;
  statsSummary: string;
  narrative: string;
}

export interface WfaStandingRow {
  rank: number;
  team: string;
  w: number;
  l: number;
  t: number;
  pct: string;
  pf: number;
  pa: number;
  home: string;
  road: string;
  conf: string;
  nonConf: string;
  streak: string;
  logoUrl?: string;
}

export interface WfaRegionStandings {
  regionName: string;
  division: "PRO" | "DIV II";
  conference: "American Conference" | "National Conference";
  teams: WfaStandingRow[];
}

export interface PredictorPoll {
  rebellionVotes: number;
  spartansVotes: number;
  userVotedTeam?: string; // "San Diego Rebellion" | "Texas Elite Spartans"
}
