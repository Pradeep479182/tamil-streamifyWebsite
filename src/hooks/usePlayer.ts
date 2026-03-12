import { useState, useRef, useEffect, useCallback } from "react";
import type { Song, RepeatMode } from "../types";

// ─── usePlayer — all audio state & controls ───────────────────────────────────
export function usePlayer(songs: Song[]) {
  const [currentSong, setCurrentSong]   = useState<Song | null>(null);
  const [isPlaying,   setIsPlaying]     = useState(false);
  const [progress,    setProgress]      = useState(0);
  const [duration,    setDuration]      = useState(0);
  const [volume,      setVolume]        = useState(0.75);
  const [shuffle,     setShuffle]       = useState(false);
  const [repeat,      setRepeat]        = useState<RepeatMode>(false);

  const audioRef = useRef<HTMLAudioElement>(null);

  // ── Set audio src when song changes ────────────────────────────────────────
  useEffect(() => {
    if (!currentSong || !audioRef.current) return;
    audioRef.current.src = currentSong.preview;
    if (isPlaying) audioRef.current.play().catch(() => {});
  }, [currentSong]);

  // ── Play / pause ────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) audioRef.current.play().catch(() => {});
    else audioRef.current.pause();
  }, [isPlaying]);

  // ── Volume ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // ── Set first song when songs load ─────────────────────────────────────────
  useEffect(() => {
    if (songs.length > 0 && !currentSong) setCurrentSong(songs[0]);
  }, [songs]);

  // ── Event handlers ──────────────────────────────────────────────────────────
  const onTimeUpdate = useCallback(() => {
    const a = audioRef.current;
    if (a) { setProgress(a.currentTime); setDuration(a.duration || 30); }
  }, []);

  const nextSong = useCallback(() => {
    if (!songs.length) return;
    const idx  = songs.findIndex((s) => s.id === currentSong?.id);
    const next = shuffle
      ? Math.floor(Math.random() * songs.length)
      : (idx + 1) % songs.length;
    setCurrentSong(songs[next]);
    setIsPlaying(true);
    setProgress(0);
  }, [currentSong, songs, shuffle]);

  const onEnded = useCallback(() => {
    if (repeat === "one") {
      if (audioRef.current) { audioRef.current.currentTime = 0; audioRef.current.play(); }
    } else {
      nextSong();
    }
  }, [repeat, nextSong]);

  // ── Public controls ─────────────────────────────────────────────────────────
  const playSong = useCallback((song: Song) => {
    if (song.id === currentSong?.id) {
      setIsPlaying((p) => !p);
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
      setProgress(0);
    }
  }, [currentSong]);

  const prevSong = useCallback(() => {
    if (!songs.length) return;
    if (progress > 3 && audioRef.current) {
      audioRef.current.currentTime = 0;
      setProgress(0);
      return;
    }
    const idx  = songs.findIndex((s) => s.id === currentSong?.id);
    const prev = (idx - 1 + songs.length) % songs.length;
    setCurrentSong(songs[prev]);
    setIsPlaying(true);
    setProgress(0);
  }, [currentSong, songs, progress]);

  const seekTo = useCallback((ratio: number) => {
    const t = Math.max(0, Math.min(1, ratio)) * (duration || 30);
    if (audioRef.current) audioRef.current.currentTime = t;
    setProgress(t);
  }, [duration]);

  const toggleRepeat = useCallback(() => {
    setRepeat((r) => (r === false ? "all" : r === "all" ? "one" : false));
  }, []);

  return {
    // state
    audioRef, currentSong, isPlaying, progress, duration, volume, shuffle, repeat,
    // setters
    setVolume, setShuffle,
    // controls
    playSong, prevSong, nextSong, seekTo, toggleRepeat,
    // audio event handlers
    onTimeUpdate, onEnded,
  };
}
