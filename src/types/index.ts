// ─── Song & Player Types ──────────────────────────────────────────────────────

export interface Song {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: number;
  cover: string | null;
  preview: string;
  genre: string;
  color: string;
  accent: string;
}

export interface Playlist {
  id: number;
  name: string;
  icon: string;
  songIds: number[];
}

export type RepeatMode = false | "all" | "one";

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  progress: number;
  duration: number;
  volume: number;
  shuffle: boolean;
  repeat: RepeatMode;
}

export interface DeezerTrack {
  id: number;
  title: string;
  duration: number;
  preview: string;
  artist: { name: string };
  album: { title: string; cover_medium: string };
}

export interface DeezerResponse {
  data: DeezerTrack[];
}
