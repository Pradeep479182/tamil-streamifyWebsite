import React from "react";
import type { Song } from "../types";
import AlbumArt from "./AlbumArt";
import { formatTime } from "../utils/helpers";

interface SongListProps {
  songs: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  isLiked: (id: number) => boolean;
  onPlay: (song: Song) => void;
  onToggleLike: (id: number) => void;
}

// ─── SongList ──────────────────────────────────────────────────────────────────
const SongList: React.FC<SongListProps> = ({
  songs,
  currentSong,
  isPlaying,
  isLiked,
  onPlay,
  onToggleLike,
}) => {
  if (songs.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "50px 0",
          color: "#333",
        }}
      >
        <div style={{ fontSize: 32, marginBottom: 10 }}>🔍</div>
        <div>No Tamil songs found</div>
      </div>
    );
  }

  return (
    <>
      {songs.map((song, idx) => {
        const isCur = song.id === currentSong?.id;
        return (
          <div
            key={song.id}
            className="srow"
            onClick={() => onPlay(song)}
            style={{
              display: "grid",
              gridTemplateColumns: "36px 1fr 140px 48px 52px",
              padding: "7px 18px",
              borderRadius: 8,
              cursor: "pointer",
              alignItems: "center",
              background: isCur ? `${song.color}12` : "transparent",
              transition: "background 0.15s",
              animation: "fadeUp 0.3s ease both",
              animationDelay: `${Math.min(idx * 0.025, 0.4)}s`,
              margin: "1px 6px",
            }}
          >
            {/* Track number / play icon */}
            <div style={{ position: "relative", width: 20, height: 18 }}>
              <span
                className="snum"
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  fontSize: 12,
                  color: isCur ? song.color : "#444",
                  fontWeight: isCur ? 700 : 400,
                  transition: "opacity 0.15s",
                }}
              >
                {isCur && isPlaying ? "♫" : idx + 1}
              </span>
              <span
                className="splay"
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  fontSize: 11,
                  color: "#ddd",
                  opacity: 0,
                  transition: "opacity 0.15s",
                }}
              >
                ▶
              </span>
            </div>

            {/* Album art + title/artist */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
              <AlbumArt song={song} size={36} animated={isCur && isPlaying} />
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: isCur ? song.accent : "#ddd",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {song.title}
                </div>
                <div style={{ fontSize: 11, color: "#555", marginTop: 1 }}>
                  {song.artist}
                </div>
              </div>
            </div>

            {/* Album */}
            <div
              style={{
                fontSize: 12,
                color: "#444",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {song.album}
            </div>

            {/* Like button */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <span
                className="slike"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleLike(song.id);
                }}
                style={{
                  opacity: isLiked(song.id) ? 1 : 0,
                  color: isLiked(song.id) ? "#f97316" : "#555",
                  cursor: "pointer",
                  fontSize: 14,
                  transition: "all 0.15s",
                }}
              >
                ♥
              </span>
            </div>

            {/* Duration */}
            <div style={{ fontSize: 12, color: "#444", textAlign: "right" }}>
              {formatTime(song.duration)}
            </div>
          </div>
        );
      })}
    </>
  );
};

export default SongList;
