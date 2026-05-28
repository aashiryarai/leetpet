import { LeetCodeStats, Submission } from "@/types";

const LC_GRAPHQL = "https://leetcode.com/graphql";

const USER_QUERY = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      username
      submitStats: submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    recentAcSubmissionList(username: $username, limit: 8) {
      title
      titleSlug
      timestamp
    }
  }
`;

export async function fetchLeetCodeStats(username: string): Promise<LeetCodeStats> {
  const res = await fetch(LC_GRAPHQL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: "https://leetcode.com",
    },
    body: JSON.stringify({ query: USER_QUERY, variables: { username } }),
    next: { revalidate: 0 },
  });

  if (!res.ok) throw new Error("LeetCode API error");

  const json = await res.json();
  if (!json.data?.matchedUser) throw new Error("User not found");

  const user = json.data.matchedUser;
  const statsMap: Record<string, number> = {};
  for (const s of user.submitStats.acSubmissionNum) {
    statsMap[s.difficulty] = s.count;
  }

  const cal = user.userCalendar?.submissionCalendar;
  let todayCount = 0;
  if (cal) {
    const parsed: Record<string, number> = JSON.parse(cal);
    const todayMidnight = Math.floor(new Date().setHours(0, 0, 0, 0) / 1000);
    for (const ts in parsed) {
      if (Math.abs(parseInt(ts) - todayMidnight) < 86400) {
        todayCount += parsed[ts];
      }
    }
  }

  return {
    username,
    totalSolved: statsMap["All"] ?? 0,
    easySolved: statsMap["Easy"] ?? 0,
    mediumSolved: statsMap["Medium"] ?? 0,
    hardSolved: statsMap["Hard"] ?? 0,
    streak: user.userCalendar?.streak ?? 0,
    todayCount,
    recentSubmissions: (json.data.recentAcSubmissionList ?? []) as Submission[],
    lastSynced: new Date().toISOString(),
  };
}

// For client components — proxies through the Next.js API route to avoid CORS
export async function fetchLeetCodeStatsClient(username: string): Promise<LeetCodeStats> {
  const res = await fetch(`/api/leetcode?username=${encodeURIComponent(username)}`);
  if (!res.ok) {
    const json = await res.json().catch(() => ({}));
    throw new Error(json.error ?? "LeetCode API error");
  }
  return res.json();
}

export function calcPet(stats: LeetCodeStats, dailyGoal: number, petName: string) {
  const { totalSolved, streak, todayCount, hardSolved, mediumSolved } = stats;
  const goalMet = todayCount >= dailyGoal;

  const level = Math.max(1, Math.floor(totalSolved / 30) + 1);
  const xpToNextLevel = 30;
  const xp = totalSolved % 30;

  const hp = Math.min(100, Math.max(10, 50 + Math.min(streak, 20) * 2 + (goalMet ? 20 : 0)));
  const happiness = Math.min(100, Math.max(10, 30 + todayCount * 12 + (goalMet ? 15 : 0)));

  const moods: [number, string][] = [
    [0, "Sleeping... solve something 😴"],
    [1, "Getting warmed up! 🌱"],
    [2, "Feeling great! 💪"],
    [4, "On fire! 🚀"],
    [7, "LEGENDARY grind mode 🌟"],
  ];
  let mood = moods[0][1];
  for (const [t, m] of moods) {
    if (todayCount >= t) mood = m;
  }

  const addons: string[] = [];
  if (totalSolved >= 10) addons.push("🎩 Wizard hat");
  if (totalSolved >= 25) addons.push("🎀 Pink bow");
  if (streak >= 7) addons.push("⭐ Star trail");
  if (hardSolved >= 10) addons.push("💎 Diamond badge");
  if (mediumSolved >= 50) addons.push("🌈 Rainbow");
  if (totalSolved >= 300) addons.push("🕶️ Shades");

  return {
    name: petName,
    level,
    hp,
    happiness,
    xp,
    xpToNextLevel,
    mood,
    unlockedAddons: addons,
  };
}

export function formatTimestamp(ts: string): string {
  const date = new Date(parseInt(ts) * 1000);
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
