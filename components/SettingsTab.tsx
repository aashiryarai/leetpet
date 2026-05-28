"use client";

import { useStore } from "@/store/useStore";

export default function SettingsTab() {
  const {
    lcUsername, stats, petName, dailyGoal, syncInterval,
    setDailyGoal, setSyncInterval, setPetName, disconnect,
  } = useStore();

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Settings</h2>

      {/* LeetCode account */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 mb-3">
        <p className="text-sm font-medium text-gray-700 mb-3">LeetCode account</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-sm text-violet-500">@{lcUsername}</p>
            <p className="text-xs text-gray-400 mt-0.5">
              {stats ? `${stats.totalSolved} solved · streak: ${stats.streak}d` : "Loading..."}
            </p>
          </div>
          <button
            onClick={disconnect}
            className="text-xs text-red-400 hover:text-red-600 border border-red-200 rounded-lg px-3 py-1.5 transition-colors"
          >
            Disconnect
          </button>
        </div>
      </div>

      {/* Pet name */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 mb-3">
        <p className="text-sm font-medium text-gray-700 mb-2">Pet name</p>
        <input
          type="text"
          defaultValue={petName}
          maxLength={20}
          onBlur={(e) => setPetName(e.target.value.trim() || "Algo")}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
        />
      </div>

      {/* Daily goal */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 mb-3">
        <p className="text-sm font-medium text-gray-700 mb-3">Daily goal</p>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={1}
            max={10}
            value={dailyGoal}
            onChange={(e) => setDailyGoal(Number(e.target.value))}
            className="flex-1 accent-violet-500"
          />
          <span className="text-base font-semibold text-gray-900 w-6 text-center">{dailyGoal}</span>
          <span className="text-sm text-gray-400">problems/day</span>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Hard problems count as 3× toward your pet&apos;s happiness. Missing your goal drains HP.
        </p>
      </div>

      {/* Sync frequency */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 mb-3">
        <p className="text-sm font-medium text-gray-700 mb-3">Sync frequency</p>
        <div className="space-y-2">
          {[15, 30, 60].map((v) => (
            <label key={v} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                name="sync"
                value={v}
                checked={syncInterval === v}
                onChange={() => setSyncInterval(v)}
                className="accent-violet-500"
              />
              <span className="text-sm text-gray-700">Every {v} min</span>
            </label>
          ))}
        </div>
      </div>

      {/* Notifications placeholder */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 mb-3">
        <p className="text-sm font-medium text-gray-700 mb-3">Notifications</p>
        {[
          "Daily reminder (9 AM)",
          "Friend overtakes you",
          "Pet health warning",
          "Streak at risk (11 PM)",
        ].map((label) => (
          <div key={label} className="flex justify-between items-center mb-2 last:mb-0">
            <span className="text-sm text-gray-700">{label}</span>
            <input type="checkbox" defaultChecked className="accent-violet-500" />
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-300 text-center mt-4">LeetPet v0.1 · data from LeetCode public API</p>
    </div>
  );
}
