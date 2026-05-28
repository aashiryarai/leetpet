"use client";

import { useState, useEffect } from "react";
import { useStore } from "@/store/useStore";
import { fetchLeetCodeStatsClient } from "@/lib/leetcode";
import ConnectScreen from "@/components/ConnectScreen";
import PetTab from "@/components/PetTab";
import SquadTab from "@/components/SquadTab";
import CompeteTab from "@/components/CompeteTab";
import SettingsTab from "@/components/SettingsTab";

type Tab = "pet" | "squad" | "compete" | "settings";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "pet", label: "My Pet", icon: "🐾" },
  { id: "squad", label: "Squad", icon: "👥" },
  { id: "compete", label: "Compete", icon: "🏆" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

export default function AppShell() {
  const [tab, setTab] = useState<Tab>("pet");
  const { lcUsername, syncInterval, setStats } = useStore();

  useEffect(() => {
    if (!lcUsername) return;
    const ms = syncInterval * 60 * 1000;
    const timer = setInterval(async () => {
      try {
        const s = await fetchLeetCodeStatsClient(lcUsername);
        setStats(s);
      } catch {}
    }, ms);
    return () => clearInterval(timer);
  }, [lcUsername, syncInterval, setStats]);

  if (!lcUsername) return <ConnectScreen />;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between">
        <span className="font-semibold text-gray-900 text-base">🐾 LeetPet</span>
        <span className="text-xs font-mono text-violet-400">@{lcUsername}</span>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        {tab === "pet" && <PetTab />}
        {tab === "squad" && <SquadTab />}
        {tab === "compete" && <CompeteTab />}
        {tab === "settings" && <SettingsTab />}
      </main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 flex flex-col items-center py-2.5 gap-0.5 transition-colors ${
              tab === t.id ? "text-violet-600" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            <span className="text-lg">{t.icon}</span>
            <span className={`text-xs font-medium ${tab === t.id ? "text-violet-600" : "text-gray-400"}`}>
              {t.label}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}
