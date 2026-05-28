export interface LeetCodeStats {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  streak: number;
  todayCount: number;
  recentSubmissions: Submission[];
  lastSynced: string;
}

export interface Submission {
  title: string;
  titleSlug: string;
  timestamp: string;
}

export interface Pet {
  name: string;
  level: number;
  hp: number;
  happiness: number;
  xp: number;
  xpToNextLevel: number;
  mood: string;
  unlockedAddons: string[];
}

export interface Friend {
  id: string;
  lcUsername: string;
  petName: string;
  petEmoji: string;
  stats: LeetCodeStats | null;
  color: string;
  initials: string;
}

export interface GroupGoal {
  target: number;
  current: number;
  description: string;
}

export interface AppState {
  lcUsername: string | null;
  stats: LeetCodeStats | null;
  pet: Pet | null;
  friends: Friend[];
  dailyGoal: number;
  groupGoal: GroupGoal;
  syncInterval: number;
  lastSynced: string | null;
  isLoading: boolean;
  error: string | null;
}
