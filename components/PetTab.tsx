"use client";

import { useState, useCallback } from "react";
import { useStore } from "@/store/useStore";
import { fetchLeetCodeStats } from "@/lib/leetcode";
import PetAvatar from "@/components/pet/PetAvatar";
import StatBar from "@/components/ui/StatBar";
import { formatTimestamp } from "@/lib/leetcode";

export default function PetTab() {
  const { lcUsername, stats, pet, dailyGoal } = useStore();
  const setStats = useStore((s) => s.setStats);
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<string>("just now");

  const resync = useCallback(async () => {
    if (!lcUsername) return;
    setSyncing(true);
    try {
      const s = await fetchLeetCodeStats(lcUsername);
      setStats(s);
      setLastSync("just now");
    } catch {
      // silently fail, keep old data
    } finally {
      setSyncing(false);
    }
  }, [lcUsername, setStats]);

  if (!pet || !stats) return null;

  const goalMet = stats.todayCount >= dailyGoal;

  const lockedAddons = [
    { name: "🌈 Rainbow", req: "Solve 300 problems" },
    { name: "🕶️ Shades", req: "300 total solved" },
    { name: "🎪 Party hat", req: "30-day streak" },
  ].filter((a) => !pet.unlockedAddons.some((u) => u.includes(a.name.split(" ")[1])));

  return (
    <div className="p-4 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">My Pet</h2>
          <p className="text-xs text-violet-400 font-mono">@{lcUsername}</p>
        </div>
        <div className="text-right">
          <span className="inline-block bg-violet-100 text-violet-800 text-xs font-medium px-2.5 py-1 rounded-full">
            🔥 {stats.streak} day streak
          </span>
          <p className="text-xs text-gray-400 mt-1">synced {lastSync}</p>
        </div>
      </div>

      {/* Sync bar */}
      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm mb-4 ${goalMet ? "bg-green-50 text-green-800" : "bg-amber-50 text-amber-800"}`}>
        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${goalMet ? "bg-green-500" : "bg-amber-400"}`} />
        <span className="flex-1">
          {goalMet
            ? `Goal met! ${stats.todayCount} solved today 🎉`
            : `${stats.todayCount}/${dailyGoal} today — keep going!`}
        </span>
        <button
          onClick={resync}
          disabled={syncing}
          className="text-xs opacity-70 hover:opacity-100 transition-opacity"
          aria-label="Refresh sync"
        >
          {syncing ? "⏳" : "↻ refresh"}
        </button>
      </div>

      {/* Pet */}
      <div className="flex flex-col items-center py-4">
        <PetAvatar pet={pet} size={160} />
        <p className="font-medium mt-2 text-gray-900">{pet.name}</p>
        <p className="text-sm text-gray-500 mt-0.5">{pet.mood}</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {[
          { label: "today", value: stats.todayCount },
          { label: "total", value: stats.totalSolved },
          { label: "streak", value: stats.streak },
          { label: `Lv ${pet.level}`, value: null },
        ].map((s, i) => (
          <div key={i} className="bg-gray-50 rounded-xl p-3 text-center">
            <p className="text-xl font-semibold text-gray-900">
              {s.value !== null ? s.value : ""}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Difficulty breakdown */}
      <div className="flex gap-4 text-sm mb-4">
        <span className="text-green-600 font-medium">E: {stats.easySolved}</span>
        <span className="text-amber-600 font-medium">M: {stats.mediumSolved}</span>
        <span className="text-red-600 font-medium">H: {stats.hardSolved}</span>
      </div>

      {/* Bars */}
      <StatBar label="HP" value={pet.hp} max={100} color="#5DCAA5" />
      <StatBar label="Happiness" value={pet.happiness} max={100} color="#FAC775" />
      <StatBar label={`XP to level ${pet.level + 1}`} value={pet.xp} max={pet.xpToNextLevel} color="#7F77DD" />

      {/* Add-ons */}
      {pet.unlockedAddons.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-medium text-gray-400 mb-2">Unlocked add-ons</p>
          <div className="flex flex-wrap gap-2">
            {pet.unlockedAddons.map((a) => (
              <span key={a} className="bg-violet-100 text-violet-800 text-xs px-2.5 py-1 rounded-full">
                {a}
              </span>
            ))}
            {lockedAddons.slice(0, 2).map((a) => (
              <span key={a.name} className="bg-gray-100 text-gray-400 text-xs px-2.5 py-1 rounded-full opacity-60">
                🔒 {a.req}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Recent solves */}
      <div className="mt-4 bg-white border border-gray-100 rounded-2xl p-4">
        <p className="text-xs font-medium text-gray-400 mb-3">Recent solved (from LeetCode)</p>
        {stats.recentSubmissions.length === 0 ? (
          <p className="text-sm text-gray-400">No recent submissions.</p>
        ) : (
          <div className="divide-y divide-gray-50">
            {stats.recentSubmissions.map((s, i) => (
              <div key={i} className="flex justify-between items-center py-2">
                <p className="text-sm text-gray-800 truncate flex-1 mr-2">{s.title}</p>
                <p className="text-xs text-gray-400 flex-shrink-0">{formatTimestamp(s.timestamp)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
