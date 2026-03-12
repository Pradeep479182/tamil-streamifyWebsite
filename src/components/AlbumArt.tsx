import React from "react";
import type { Song } from "../types";

interface AlbumArtProps {
  song: Song;
  size?: number;
  animated?: boolean;
}

// ─── AlbumArt — displays cover image or animated music note fallback ──────────
const AlbumArt: React.FC<AlbumArtProps> = ({ song, size = 56, animated = false }) => {
  const radius = size > 80 ? 16 : 8;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        overflow: "hidden",
        flexShrink: 0,
        position: "relative",
        background: `linear-gradient(135deg, ${song.color}99, ${song.color}22)`,
        boxShadow: animated
          ? `0 0 32px ${song.color}88`
          : `0 4px 16px ${song.color}44`,
        transition: "box-shadow 0.4s ease",
      }}
    >
      {song.cover ? (
        <img
          src={song.cover}
          alt={song.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            animation: animated ? "spinSlow 12s linear infinite" : "none",
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: size * 0.38,
            animation: animated ? "spinSlow 8s linear infinite" : "none",
          }}
        >
          ♫
        </div>
      )}

      {/* Shine overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 30% 25%, ${song.accent}22 0%, transparent 55%)`,
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

export default AlbumArt;
