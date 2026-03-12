import { SONG_COLORS } from "./constants";
import type { Song, DeezerTrack } from "../types";

// ─── Format seconds → m:ss ────────────────────────────────────────────────────
export const formatTime = (seconds: number): string => {
  if (!seconds || isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

// ─── Map a Deezer track to our Song shape ─────────────────────────────────────
export const mapDeezerTrack = (track: DeezerTrack, index: number): Song => ({
  id:       track.id,
  title:    track.title,
  artist:   track.artist?.name  ?? "Unknown Artist",
  album:    track.album?.title  ?? "Tamil Hits",
  duration: track.duration      ?? 30,
  cover:    track.album?.cover_medium ?? null,
  preview:  track.preview,
  genre:    "Tamil",
  ...SONG_COLORS[index % SONG_COLORS.length],
});

// ─── Clamp a number between min and max ──────────────────────────────────────
export const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

// ─── Shuffle an array (Fisher–Yates) ─────────────────────────────────────────
export const shuffleArray = <T>(arr: T[]): T[] => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
