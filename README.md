# 🐾 LeetPet

Keep your virtual pet alive by solving LeetCode problems every day. Auto-syncs with LeetCode — no manual logging required.

## Features

- **Auto-sync** from LeetCode's public GraphQL API (every 30 min, configurable)
- **Virtual pet** with HP, Happiness, and XP that react to your solve streak
- **Unlockable add-ons** (hat, bow, star trail, diamond badge, rainbow, shades)
- **Squad** — add friends by their LeetCode username, see who solved what today
- **Leaderboard** — compete on total solved count with weekly heatmap
- **Group goals** — combined daily problem target for your squad
- **Persistent state** — survives page refresh via localStorage (Zustand persist)

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Zustand** (state + persistence)
- **LeetCode GraphQL API** (public, no auth needed)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000 and enter your LeetCode username.

> Your LeetCode profile must be set to **public** for the sync to work.

## Project Structure

```
app/
  page.tsx              # Entry point
  layout.tsx            # Root layout
  api/leetcode/route.ts # API proxy route
components/
  AppShell.tsx          # Tab navigation + auto-sync timer
  ConnectScreen.tsx     # Onboarding / username setup
  PetTab.tsx            # Pet view with stats + recent solves
  SquadTab.tsx          # Friends list + group goal
  CompeteTab.tsx        # Leaderboard + week heatmap
  SettingsTab.tsx       # Goals, sync interval, notifications
  pet/PetAvatar.tsx     # SVG pet that changes based on stats
  ui/StatBar.tsx        # Reusable HP/XP bar
lib/
  leetcode.ts           # API fetching + pet stat calculations
store/
  useStore.ts           # Zustand global state
types/
  index.ts              # Shared TypeScript types
```

## Ideas for Next Steps

- Move LeetCode fetch to API route (avoid CORS in production)
- Push notifications (Web Push or OneSignal)
- Pet evolution: egg -> baby -> adult -> legendary
- Multiple pet types unlocked by milestones
- Weekly seasons with leaderboard reset
- Friend nudge button
- Difficulty-weighted scoring (Hard=3x, Medium=2x, Easy=1x)
- Full 6-month submission heatmap
- Backend persistence (Supabase) for multi-device sync
