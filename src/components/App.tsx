import React, { useState, useEffect } from "react";
import "../assets/styles.css";

import { loadTamilSongs } from "../utils/api";
import { usePlayer }       from "../hooks/usePlayer";
import { useLiked }        from "../hooks/useLiked";

import LoadingScreen   from "./LoadingScreen";
import ErrorScreen     from "./ErrorScreen";
import Sidebar         from "./Sidebar";
import TopBar          from "./TopBar";
import NowPlayingHero  from "./NowPlayingHero";
import SongList        from "./SongList";
import PlayerBar       from "./PlayerBar";

import type { Song } from "../types";

// ─── App ───────────────────────────────────────────────────────────────────────
const App: React.FC = () => {
  /* ── Data state ─────────────────────────────────────────────────────────── */
  const [songs,   setSongs]   = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);

  /* ── UI state ───────────────────────────────────────────────────────────── */
  const [activeNav, setActiveNav] = useState("home");
  const [search,    setSearch]    = useState("");

  /* ── Hooks ──────────────────────────────────────────────────────────────── */
  const {
    audioRef,
    currentSong, isPlaying, progress, duration, volume, shuffle, repeat,
    setVolume, setShuffle,
    playSong, prevSong, nextSong, seekTo, toggleRepeat,
    onTimeUpdate, onEnded,
  } = usePlayer(songs);

  const { isLiked, toggleLike } = useLiked();

  /* ── Fetch songs on mount ───────────────────────────────────────────────── */
  const fetchSongs = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await loadTamilSongs();
      setSongs(data);
    } catch (err) {
      setError("Could not load Tamil songs. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSongs(); }, []);

  /* ── Filtered list ──────────────────────────────────────────────────────── */
  const filtered = search
    ? songs.filter((s) =>
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.artist.toLowerCase().includes(search.toLowerCase()) ||
        s.album.toLowerCase().includes(search.toLowerCase())
      )
    : songs;

  /* ── Early returns ──────────────────────────────────────────────────────── */
  if (loading) return <LoadingScreen />;
  if (error)   return <ErrorScreen message={error} onRetry={fetchSongs} />;

  /* ── Render ─────────────────────────────────────────────────────────────── */
  return (
    <>
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        onTimeUpdate={onTimeUpdate}
        onEnded={onEnded}
        onLoadedMetadata={onTimeUpdate}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          background: "#080810",
          fontFamily: "'DM Sans', sans-serif",
          color: "#fff",
          overflow: "hidden",
        }}
      >
        {/* ── Top section ── */}
        <div
          style={{
            display: "flex",
            flex: 1,
            overflow: "hidden",
            gap: 8,
            padding: "8px 8px 0",
          }}
        >
          {/* Sidebar */}
          <Sidebar
            activeNav={activeNav}
            onNavChange={setActiveNav}
            songCount={songs.length}
          />

          {/* Main panel */}
          <main
            style={{
              flex: 1,
              background: "#111119",
              borderRadius: 12,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            <TopBar search={search} onSearchChange={setSearch} />

            {currentSong && (
              <NowPlayingHero song={currentSong} isPlaying={isPlaying} />
            )}

            {/* Column headers */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "36px 1fr 140px 48px 52px",
                padding: "10px 18px 8px",
                fontSize: 10,
                color: "#333",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                borderBottom: "1px solid rgba(255,255,255,0.04)",
                flexShrink: 0,
              }}
            >
              <span>#</span>
              <span>Title</span>
              <span>Album</span>
              <span />
              <span style={{ textAlign: "right" }}>⏱</span>
            </div>

            {/* Song rows */}
            <div style={{ overflow: "auto", flex: 1, paddingBottom: 8 }}>
              <SongList
                songs={filtered}
                currentSong={currentSong}
                isPlaying={isPlaying}
                isLiked={isLiked}
                onPlay={playSong}
                onToggleLike={toggleLike}
              />
            </div>
          </main>
        </div>

        {/* ── Player bar ── */}
        <PlayerBar
          currentSong={currentSong}
          isPlaying={isPlaying}
          progress={progress}
          duration={duration}
          volume={volume}
          shuffle={shuffle}
          repeat={repeat}
          isLiked={isLiked}
          onToggleLike={toggleLike}
          onPlayPause={() => {
            if (currentSong) playSong(currentSong);
          }}
          onPrev={prevSong}
          onNext={nextSong}
          onSeek={seekTo}
          onVolumeChange={setVolume}
          onToggleShuffle={() => setShuffle((s) => !s)}
          onToggleRepeat={toggleRepeat}
        />
      </div>
    </>
  );
};

export default App;
