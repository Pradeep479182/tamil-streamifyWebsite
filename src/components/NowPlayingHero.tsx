import React from "react";
import type { Song } from "../types";
import AlbumArt from "./AlbumArt";

interface NowPlayingHeroProps {
  song: Song;
  isPlaying: boolean;
}

// ─── NowPlayingHero — banner at top of song list ──────────────────────────────
const NowPlayingHero: React.FC<NowPlayingHeroProps> = ({ song, isPlaying }) => (
  <div
    style={{
      padding: "18px 22px",
      background: `linear-gradient(160deg, ${song.color}24 0%, transparent 100%)`,
      borderBottom: "1px solid rgba(255,255,255,0.04)",
      display: "flex",
      gap: 16,
      alignItems: "center",
      flexShrink: 0,
    }}
  >
    <AlbumArt song={song} size={72} animated={isPlaying} />

    <div style={{ flex: 1, minWidth: 0 }}>
      <div
        style={{
          fontSize: 10,
          color: "#555",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: 3,
        }}
      >
        {isPlaying ? "▶ Now Playing" : "⏸ Paused"}
      </div>
      <div
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 20,
          fontWeight: 700,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          color: song.accent,
          marginBottom: 2,
        }}
      >
        {song.title}
      </div>
      <div style={{ color: "#777", fontSize: 13 }}>
        {song.artist} · {song.album}
      </div>
    </div>

    {/* Live waveform bars */}
    {isPlaying && (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 3,
          height: 26,
        }}
      >
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{
              width: 3,
              height: "100%",
              borderRadius: 2,
              background: song.color,
              transformOrigin: "bottom",
              animation: `waveBar ${0.36 + i * 0.09}s ease-in-out infinite`,
              animationDelay: `${i * 0.06}s`,
            }}
          />
        ))}
      </div>
    )}

    {/* Genre badge */}
    <div
      style={{
        padding: "4px 12px",
        borderRadius: 20,
        background: `${song.color}28`,
        border: `1px solid ${song.color}55`,
        fontSize: 10,
        fontWeight: 800,
        color: song.accent,
        letterSpacing: "0.1em",
        flexShrink: 0,
      }}
    >
      🎵 TAMIL
    </div>
  </div>
);

export default NowPlayingHero;
