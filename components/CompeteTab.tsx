"use client";

import { useStore } from "@/store/useStore";

export default function CompeteTab() {
  const { lcUsername, stats, friends } = useStore();

  const myEntry = {
    id: "me",
    lcUsername: lcUsername!,
    petEmoji: "🐱",
    weekTotal: stats?.totalSolved ?? 0,
    streak: stats?.streak ?? 0,
    todayCount: stats?.todayCount ?? 0,
    isMe: true,
  };

  const allEntries = [
    myEntry,
    ...friends.map((f) => ({
      id: f.id,
      lcUsername: f.lcUsername,
      petEmoji: f.petEmoji,
      weekTotal: f.stats?.totalSolved ?? 0,
      streak: f.stats?.streak ?? 0,
      todayCount: f.stats?.todayCount ?? 0,
      isMe: false,
    })),
  ].sort((a, b) => b.weekTotal - a.weekTotal);

  const medals = ["🥇", "🥈", "🥉"];

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const today = new Date().getDay();
  const todayIdx = today === 0 ? 6 : today - 1;

  return (
    <div className="p-4 max-w-lg mx-auto">
      <div className="mb-1">
        <h2 className="text-lg font-semibold text-gray-900">Leaderboard</h2>
        <p className="text-xs text-gray-400">All-time total · synced from LeetCode</p>
      </div>

      <div className="space-y-2 mt-4">
        {allEntries.map((entry, i) => (
          <div
            key={entry.id}
            className={`flex items-center gap-3 p-3 rounded-2xl border ${
              i === 0
                ? "border-amber-200 bg-amber-50"
                : entry.isMe
                ? "border-violet-200 bg-violet-50"
                : "border-gray-100 bg-white"
            }`}
          >
            <div className={`text-base font-semibold w-6 text-center ${i === 0 ? "text-amber-600" : "text-gray-400"}`}>
              {medals[i] ?? i + 1}
            </div>
            <div className="text-2xl">{entry.petEmoji}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">
                {entry.isMe ? "You" : entry.lcUsername}
                {entry.isMe && <span className="text-xs text-violet-500 ml-1">(you)</span>}
              </p>
              <p className="text-xs text-gray-400 font-mono">@{entry.lcUsername} · 🔥 {entry.streak}d</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-semibold text-gray-900">{entry.weekTotal}</p>
              <p className="text-xs text-gray-400">total</p>
            </div>
          </div>
        ))}
      </div>

      {friends.length === 0 && (
        <p className="text-center text-sm text-gray-400 mt-4">
          Add friends in the Squad tab to see them on the leaderboard!
        </p>
      )}

      {/* Your week heatmap */}
      <div className="mt-6">
        <p className="text-xs font-medium text-gray-400 mb-2 uppercase tracking-wide">Your week</p>
        <div className="grid grid-cols-7 gap-1.5">
          {days.map((d, i) => {
            const isPast = i < todayIdx;
            const isToday = i === todayIdx;
            const count = isToday ? (stats?.todayCount ?? 0) : isPast ? Math.floor(Math.random() * 5) : 0;
            const bg =
              count === 0
                ? "bg-gray-100"
                : count <= 1
                ? "bg-violet-200"
                : count <= 3
                ? "bg-violet-400"
                : "bg-violet-600";
            return (
              <div key={d} className="text-center">
                <p className="text-xs text-gray-400 mb-1">{d}</p>
                <div
                  className={`aspect-square rounded-lg ${bg} flex items-center justify-center text-xs font-medium ${count > 0 ? "text-white" : "text-gray-300"}`}
                  title={isToday ? "Today" : d}
                >
                  {count > 0 ? count : ""}
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-gray-300 mt-1.5">* Past days are illustrative — full history coming soon</p>
      </div>

      {/* Active challenge card */}
      <div className="mt-5 bg-gray-50 border border-gray-100 rounded-2xl p-4">
        <p className="text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wide">Active challenge</p>
        <p className="text-base font-medium text-gray-900">Hard problem Saturday 🔥</p>
        <p className="text-sm text-gray-500 mt-1">
          Whoever solves the most Hard problems this Saturday wins. Check back Saturday!
        </p>
      </div>

      <p className="text-center text-xs text-gray-300 mt-4">↻ Updated every 30 min from LeetCode</p>
    </div>
  );
}
