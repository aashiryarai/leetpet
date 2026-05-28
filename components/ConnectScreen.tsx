"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { fetchLeetCodeStatsClient } from "@/lib/leetcode";

export default function ConnectScreen() {
  const [username, setUsernameLocal] = useState("");
  const [petName, setPetNameLocal] = useState("Algo");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { setUsername, setPetName, setStats } = useStore();

  async function handleConnect() {
    const u = username.trim();
    if (!u) return;
    setLoading(true);
    setError(null);
    try {
      const stats = await fetchLeetCodeStatsClient(u);
      setPetName(petName.trim() || "Algo");
      setUsername(u);
      setStats(stats);
    } catch {
      setError(`Could not find LeetCode user "${u}". Make sure your profile is public.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">🐣</div>
          <h1 className="text-2xl font-semibold text-gray-900">Welcome to LeetPet</h1>
          <p className="text-gray-500 mt-2 text-sm">
            Connect your LeetCode account and hatch your pet. Solve problems daily to keep it alive.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-4">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              LeetCode username
            </label>
            <input
              type="text"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
              placeholder="your-leetcode-username"
              value={username}
              onChange={(e) => setUsernameLocal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleConnect()}
            />
          </div>
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name your pet
            </label>
            <input
              type="text"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
              placeholder="Algo"
              value={petName}
              onChange={(e) => setPetNameLocal(e.target.value)}
              maxLength={20}
            />
          </div>
          {error && (
            <div className="mb-4 text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
              {error}
            </div>
          )}
          <button
            onClick={handleConnect}
            disabled={loading || !username.trim()}
            className="w-full py-3 bg-violet-500 hover:bg-violet-600 disabled:bg-gray-200 disabled:text-gray-400 text-white rounded-xl font-medium transition-colors"
          >
            {loading ? "Connecting..." : "Connect & hatch pet"}
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-5 text-sm text-gray-500 space-y-3">
          <div className="flex gap-3">
            <span className="text-violet-500">🔒</span>
            <span><strong className="text-gray-700">Read-only</strong> — we only read your public submission history. No password needed.</span>
          </div>
          <div className="flex gap-3">
            <span className="text-violet-500">🔄</span>
            <span><strong className="text-gray-700">Auto-syncs</strong> — solve on LeetCode, your pet updates. No manual logging.</span>
          </div>
          <div className="flex gap-3">
            <span className="text-violet-500">👥</span>
            <span><strong className="text-gray-700">Invite friends</strong> by their LeetCode username to compete and keep each other accountable.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
