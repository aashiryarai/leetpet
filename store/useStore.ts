import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LeetCodeStats, Friend, Pet, GroupGoal } from "@/types";
import { calcPet } from "@/lib/leetcode";

interface Store {
  lcUsername: string | null;
  petName: string;
  stats: LeetCodeStats | null;
  pet: Pet | null;
  friends: Friend[];
  dailyGoal: number;
  syncInterval: number;
  groupGoal: GroupGoal;
  isLoading: boolean;
  error: string | null;

  setUsername: (u: string) => void;
  setPetName: (n: string) => void;
  setStats: (s: LeetCodeStats) => void;
  setDailyGoal: (g: number) => void;
  setSyncInterval: (i: number) => void;
  addFriend: (f: Friend) => void;
  removeFriend: (id: string) => void;
  updateFriendStats: (id: string, s: LeetCodeStats) => void;
  setLoading: (v: boolean) => void;
  setError: (e: string | null) => void;
  disconnect: () => void;
  setGroupGoal: (g: GroupGoal) => void;
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      lcUsername: null,
      petName: "Algo",
      stats: null,
      pet: null,
      friends: [],
      dailyGoal: 2,
      syncInterval: 30,
      isLoading: false,
      error: null,
      groupGoal: { target: 20, current: 0, description: "20 problems combined today" },

      setUsername: (u) => set({ lcUsername: u, error: null }),
      setPetName: (n) => set({ petName: n }),

      setStats: (s) => {
        const { dailyGoal, petName } = get();
        const pet = calcPet(s, dailyGoal, petName);
        set({ stats: s, pet });
      },

      setDailyGoal: (g) => {
        const { stats, petName } = get();
        const pet = stats ? calcPet(stats, g, petName) : null;
        set({ dailyGoal: g, pet });
      },

      setSyncInterval: (i) => set({ syncInterval: i }),

      addFriend: (f) =>
        set((state) => ({ friends: [...state.friends, f] })),

      removeFriend: (id) =>
        set((state) => ({ friends: state.friends.filter((f) => f.id !== id) })),

      updateFriendStats: (id, s) =>
        set((state) => ({
          friends: state.friends.map((f) =>
            f.id === id ? { ...f, stats: s } : f
          ),
        })),

      setLoading: (v) => set({ isLoading: v }),
      setError: (e) => set({ error: e }),

      disconnect: () =>
        set({
          lcUsername: null,
          stats: null,
          pet: null,
          error: null,
        }),

      setGroupGoal: (g) => set({ groupGoal: g }),
    }),
    {
      name: "leetpet-store",
      partialize: (s) => ({
        lcUsername: s.lcUsername,
        petName: s.petName,
        stats: s.stats,
        pet: s.pet,
        friends: s.friends,
        dailyGoal: s.dailyGoal,
        syncInterval: s.syncInterval,
        groupGoal: s.groupGoal,
      }),
    }
  )
);
