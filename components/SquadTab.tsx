"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { fetchLeetCodeStats } from "@/lib/leetcode";
import { Friend } from "@/types";

const COLORS = [
  { bg: "bg-teal-100", text: "text-teal-800" },
  { bg: "bg-amber-100", text: "text-amber-800" },
  { bg: "bg-pink-100", text: "text-pink-800" },
  { bg: "bg-blue-100", text: "text-blue-800" },
];

function getInitials(username: string) {
  return username.slice(0, 2).toUpperCase();
}

export default function SquadTab() {
  const { lcUsername, stats, friends, groupGoal, addFriend, removeFriend, updateFriendStats } = useStore();
  const [input, setInput] = useState("");
  const [adding, setAdding] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const myCount = stats?.todayCount ?? 0;
  const friendsTotal = friends.reduce((sum, f) => sum + (f.stats?.todayCount ?? 0), 0);
  const totalToday = myCount + friendsTotal;
  const groupPct = Math.min(100, Math.round((totalToday / groupGoal.target) * 100));

  async function handleAddFriend() {
    const u = input.trim();
    if (!u || u === lcUsername) return;
    if (friends.some((f) => f.lcUsername === u)) {
      setError("Already in squad!");
      return;
    }
    setAdding(true);
    setError(null);
    try {
      const s = await fetchLeetCodeStats(u);
      const colorIdx = friends.length % COLORS.length;
      const friend: Friend = {
        id: crypto.randomUUID(),
        lcUsername: u,
        petName: "Pet",
        petEmoji: ["🐱", "🐶", "🐰", "🦊"][friends.length % 4],
        stats: s,
        color: COLORS[colorIdx].bg + " " + COLORS[colorIdx].text,
        initials: getInitials(u),
      };
      addFriend(friend);
      setInput("");
      setShowInvite(false);
    } catch {
      setError(`Couldn't find @${u} on LeetCode.`);
    } finally {
      setAdding(false);
    }
  }

  async function refreshFriend(id: string, username: string) {
    try {
      const s = await fetchLeetCodeStats(username);
      updateFriendStats(id, s);
    } catch {}
  }

  const allMembers = [
    { id: "me", lcUsername: lcUsername!, petEmoji: "🐱", stats, color: "bg-violet-100 text-violet-800", initials: getInitials(lcUsername ?? "YO"), isMe: true },
    ...friends.map((f) => ({ ...f, isMe: false })),
  ].sort((a, b) => (b.stats?.todayCount ?? 0) - (a.stats?.todayCount ?? 0));

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="p-4 max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Squad</h2>
        <button
          onClick={() => setShowInvite(!showInvite)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-500 hover:bg-gray-50 transition-colors"
        >
          + Add friend
        </button>
      </div>

      {showInvite && (
        <div className="bg-white border border-gray-200 rounded-2xl p-4 mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Add by LeetCode username</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddFriend()}
              placeholder="their-leetcode-username"
              className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
            />
            <button
              onClick={handleAddFriend}
              disabled={adding || !input.trim()}
              className="px-4 bg-violet-500 text-white rounded-lg text-sm font-medium hover:bg-violet-600 disabled:bg-gray-200 disabled:text-gray-400 transition-colors"
            >
              {adding ? "..." : "Add"}
            </button>
          </div>
          {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
          <p className="text-xs text-gray-400 mt-2">Their profile must be public on LeetCode.</p>
        </div>
      )}

      {/* Group goal */}
      <div className="bg-violet-50 border border-violet-200 rounded-2xl p-4 mb-4">
        <p className="text-xs font-semibold text-violet-600 mb-1 uppercase tracking-wide">Group goal today</p>
        <p className="text-base font-semibold text-violet-900">{groupGoal.target} problems combined</p>
        <p className="text-xs text-violet-600 mt-0.5 mb-2.5">
          {totalToday}/{groupGoal.target} done · synced live from LeetCode
        </p>
        <div className="h-2 bg-violet-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-violet-500 rounded-full transition-all duration-700"
            style={{ width: `${groupPct}%` }}
          />
        </div>
      </div>

      <p className="text-xs font-medium text-gray-400 mb-2 uppercase tracking-wide">Today&apos;s activity</p>

      <div className="space-y-2">
        {allMembers.map((m, i) => {
          const todayN = m.stats?.todayCount ?? 0;
          const atRisk = todayN === 0 && !m.isMe;
          return (
            <div
              key={m.id}
              className={`flex items-center gap-3 p-3 bg-white rounded-2xl border ${atRisk ? "border-red-200" : "border-gray-100"}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 ${m.color}`}>
                {m.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-medium text-gray-900">
                    {m.isMe ? "You" : m.lcUsername}
                  </span>
                  {medals[i] && (
                    <span className="text-xs">{medals[i]}</span>
                  )}
                  {atRisk && (
                    <span className="text-xs bg-red-50 text-red-600 px-1.5 py-0.5 rounded-full">⚠️ 0 today</span>
                  )}
                </div>
                <p className="text-xs text-gray-400 font-mono">@{m.lcUsername}</p>
              </div>
              <div className="text-right flex-shrink-0 flex items-center gap-2">
                {!m.isMe && (
                  <button
                    onClick={() => refreshFriend(m.id, m.lcUsername)}
                    className="text-gray-300 hover:text-gray-500 text-xs"
                    title="Refresh"
                  >
                    ↻
                  </button>
                )}
                <div>
                  <p className={`text-lg font-semibold ${atRisk ? "text-red-400" : "text-gray-900"}`}>
                    {todayN}
                  </p>
                  <p className="text-xs text-gray-400">solved</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {friends.length === 0 && (
        <p className="text-center text-sm text-gray-400 mt-6">
          No friends yet — add some to keep each other accountable!
        </p>
      )}

      <p className="text-center text-xs text-gray-300 mt-4">↻ Stats pull from LeetCode every 30 min</p>

      {/* Remove friend option */}
      {friends.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-medium text-gray-400 mb-2">Manage squad</p>
          <div className="space-y-1">
            {friends.map((f) => (
              <div key={f.id} className="flex justify-between items-center text-sm">
                <span className="text-gray-500 font-mono">@{f.lcUsername}</span>
                <button
                  onClick={() => removeFriend(f.id)}
                  className="text-xs text-red-400 hover:text-red-600"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
