# 🚀 Subreddit Tug-of-War: Cosmic Orbit

**A real-time multiplayer orbital physics game across 25 cosmic levels built for Reddit Devvit & Modern Web Communities.**

🌐 **Live Playable Game:** [https://vercel.app](https://vercel.app)  
👾 **Public Subreddit Hub:** [r/tug_of_war_chaos_dev](https://reddit.com)  
🛠️ **Devvit App Portal:** [://reddit.com](https://://reddit.com)

---

## 🎯 Inspiration & Problem
Online communities often struggle with passive scrolling. **Subreddit Tug-of-War: Cosmic Orbit** turns every community member into an active cosmic commander competing in a live, persistent **SOLAR vs. VOID** faction tug-of-war—where every orbital slingshot shot shifts the community battle meter in real time.

## ✨ Key Features
- **🪐 25-Level Cosmic Physics Campaign:** Multi-body orbital slingshot physics featuring planets, wormholes, black holes, laser matrices, and moving targets (`1. First Orbit` to `25. Cosmic Grand Finale`).
- **⚔️ Real-Time Faction Tug-of-War (`SOLAR` vs `VOID`):** Live persistent progress bar powered by **Upstash Redis** serverless state.
- **👻 Asynchronous Ghost Replays:** Race against the `#1` recorded winning trajectory in real time.
- **🏆 Live Top Commanders Leaderboard:** Real-time ranking modal syncing player points and faction allegiance.
- **🪙 Cosmic Coins & Win Streak Multipliers:** Earn in-game Cosmic Coins (`🪙`), unlock skins, and trigger `1.5x` Win Streak bonuses with Supernova particle explosions.
- **🎴 Viral PNG Battle Card (`FLEX`):** Client-side HTML5 Canvas generator that creates a shareable rank card with challenge links and Web Share API support.
- **🔊 Zero-Dependency Web Audio Synth & Haptics:** Procedural space launch, hit, victory, and UI sound effects paired with mobile vibration feedback.

## 🛠️ Tech Stack
- **Frontend:** React, TypeScript, HTML5 Canvas Physics Engine, Web Audio API
- **Backend & Persistence:** Hono, Upstash Redis, Reddit Devvit SDK
- **Deployment:** Vercel Serverless & Reddit Devvit

## 🚀 Local Setup & Deployment
```bash
git clone https://github.com
cd reddit-daily-game/tug-of-war-chaos
npm install
npm run build
```

## 🎥 Hackathon Demo Flow (60 Seconds)
1. **Launch & Orbit:** Pull the slingshot probe to curve around planetary gravity wells and hit the target zone.
2. **Watch Live Tug-of-War & Rewards:** Trigger Supernova bursts, claim `🪙 Cosmic Coins` with Win Streak multipliers, and watch `SOLAR %` vs `VOID %` shift live.
3. **Explore 25 Levels & Leaderboard (`🏆 TOP`):** Browse the 25-level campaign and inspect live commander rankings synced via Redis.
4. **Generate Battle Card (`FLEX`):** Export a custom high-res PNG Battle Card to challenge friends.
