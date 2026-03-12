import type { Playlist } from "../types";

// ─── Color Palette ────────────────────────────────────────────────────────────
export const SONG_COLORS = [
  { color: "#f97316", accent: "#fdba74" },
  { color: "#ec4899", accent: "#f9a8d4" },
  { color: "#6366f1", accent: "#a5b4fc" },
  { color: "#0ea5e9", accent: "#7dd3fc" },
  { color: "#14b8a6", accent: "#5eead4" },
  { color: "#f59e0b", accent: "#fcd34d" },
  { color: "#22c55e", accent: "#86efac" },
  { color: "#8b5cf6", accent: "#c4b5fd" },
  { color: "#ef4444", accent: "#fca5a5" },
  { color: "#d946ef", accent: "#f0abfc" },
  { color: "#06b6d4", accent: "#67e8f9" },
  { color: "#84cc16", accent: "#bef264" },
];

// ─── Default Playlists ────────────────────────────────────────────────────────
export const DEFAULT_PLAYLISTS: Playlist[] = [
  { id: 1, name: "Liked Songs",   icon: "♥", songIds: [] },
  { id: 2, name: "ARR Classics",  icon: "🎵", songIds: [] },
  { id: 3, name: "Yuvan Vibes",   icon: "🌙", songIds: [] },
  { id: 4, name: "Anirudh Beats", icon: "🔥", songIds: [] },
];

// ─── Deezer Search Queries ────────────────────────────────────────────────────
export const DEEZER_QUERIES = [
  "AR+Rahman+Tamil",
  "Anirudh+Ravichander",
  "Yuvan+Shankar+Raja",
  "Ilaiyaraaja+Tamil",
];

// ─── Loading Messages ─────────────────────────────────────────────────────────
export const LOADING_STEPS = [
  "Connecting to Deezer…",
  "Fetching AR Rahman hits…",
  "Loading Anirudh tracks…",
  "Loading Yuvan classics…",
  "Building your library…",
];

// ─── Navigation Items ─────────────────────────────────────────────────────────
export const NAV_ITEMS = [
  { id: "home",    icon: "⌂", label: "Home"         },
  { id: "search",  icon: "⌕", label: "Search"       },
  { id: "library", icon: "▦", label: "Your Library" },
];
