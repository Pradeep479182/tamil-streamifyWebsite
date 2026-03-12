import React, { useRef } from "react";
import type { Song, RepeatMode } from "../types";
import AlbumArt from "./AlbumArt";
import { formatTime } from "../utils/helpers";

interface PlayerBarProps {
  currentSong: Song | null;
  isPlaying: boolean;
  progress: number;
  duration: number;
  volume: number;
  shuffle: boolean;
  repeat: RepeatMode;
  isLiked: (id: number) => boolean;
  onToggleLike: (id: number) => void;
  onPlayPause: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (ratio: number) => void;
  onVolumeChange: (v: number) => void;
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
}

// ─── PlayerBar ─────────────────────────────────────────────────────────────────
const PlayerBar: React.FC<PlayerBarProps> = ({
  currentSong,
  isPlaying,
  progress,
  duration,
  volume,
  shuffle,
  repeat,
  isLiked,
  onToggleLike,
  onPlayPause,
  onPrev,
  onNext,
  onSeek,
  onVolumeChange,
  onToggleShuffle,
  onToggleRepeat,
}) => {
  const progressRef = useRef<HTMLDivElement>(null);
  const cs = currentSong ?? { color: "#f97316", accent: "#fdba74", title: "", artist: "", id: 0 } as Song;
  const pct = duration ? (progress / duration) * 100 : 0;

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const bar = progressRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    onSeek((e.clientX - rect.left) / rect.width);
  };

  return (
    <div
      style={{
        height: 82,
        flexShrink: 0,
        background: "#0d0d16",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        display: "flex",
        alignItems: "center",
        gap: 16,
        margin: "8px",
        borderRadius: 12,
        padding: "0 18px",
        boxShadow: currentSong ? `0 -6px 36px ${cs.color}1e` : "none",
        transition: "box-shadow 0.5s ease",
      }}
    >
      {/* ── Song info ── */}
      <div
        style={{
          width: 200,
          display: "flex",
          alignItems: "center",
          gap: 10,
          flexShrink: 0,
        }}
      >
        {currentSong && <AlbumArt song={cs} size={44} animated={isPlaying} />}
        <div style={{ minWidth: 0, flex: 1 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: cs.accent,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {cs.title || "—"}
          </div>
          <div style={{ fontSize: 11, color: "#555", marginTop: 1 }}>
            {(currentSong as Song | null)?.artist ?? "Select a song"}
          </div>
        </div>
        {currentSong && (
          <button
            onClick={() => onToggleLike(currentSong.id)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: isLiked(currentSong.id) ? "#f97316" : "#333",
              fontSize: 14,
              transition: "all 0.15s",
              flexShrink: 0,
            }}
          >
            ♥
          </button>
        )}
      </div>

      {/* ── Controls + Progress ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
        }}
      >
        {/* Control buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button
            className="cb"
            onClick={onToggleShuffle}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 15,
              color: shuffle ? "#f97316" : "#444",
              transition: "all 0.15s",
            }}
            title="Shuffle"
          >
            ⇄
          </button>
          <button
            className="cb"
            onClick={onPrev}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 20,
              color: "#777",
              transition: "all 0.15s",
            }}
          >
            ⏮
          </button>
          <button
            className="pb"
            onClick={onPlayPause}
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              background: `linear-gradient(135deg, ${cs.color} 0%, ${cs.accent}aa 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              transition: "transform 0.15s, filter 0.15s",
              boxShadow: `0 0 18px ${cs.color}66`,
            }}
          >
            <span style={{ color: "#fff" }}>{isPlaying ? "⏸" : "▶"}</span>
          </button>
          <button
            className="cb"
            onClick={onNext}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 20,
              color: "#777",
              transition: "all 0.15s",
            }}
          >
            ⏭
          </button>
          <button
            className="cb"
            onClick={onToggleRepeat}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 15,
              color: repeat ? "#f97316" : "#444",
              transition: "all 0.15s",
            }}
            title="Repeat"
          >
            {repeat === "one" ? "↺¹" : "↺"}
          </button>
        </div>

        {/* Progress bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            width: "100%",
            maxWidth: 500,
          }}
        >
          <span
            style={{
              fontSize: 10,
              color: "#333",
              width: 28,
              textAlign: "right",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {formatTime(progress)}
          </span>
          <div
            ref={progressRef}
            className="pw"
            onClick={handleProgressClick}
            style={{
              flex: 1,
              height: 4,
              background: "rgba(255,255,255,0.07)",
              borderRadius: 4,
              cursor: "pointer",
              position: "relative",
            }}
          >
            <div
              style={{
                height: "100%",
                borderRadius: 4,
                width: `${pct}%`,
                background: `linear-gradient(90deg, ${cs.color}, ${cs.accent})`,
                transition: "width 0.1s linear",
              }}
            />
            <div
              className="pth"
              style={{
                position: "absolute",
                top: "50%",
                left: `${pct}%`,
                transform: "translate(-50%,-50%) scale(0)",
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#fff",
                opacity: 0,
                transition: "opacity 0.15s, transform 0.15s",
                pointerEvents: "none",
              }}
            />
          </div>
          <span
            style={{
              fontSize: 10,
              color: "#333",
              width: 28,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {formatTime(duration || (currentSong?.duration ?? 0))}
          </span>
        </div>
      </div>

      {/* ── Volume ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          width: 140,
          flexShrink: 0,
          justifyContent: "flex-end",
        }}
      >
        <span style={{ fontSize: 13, color: "#444" }}>
          {volume === 0 ? "🔇" : volume < 0.5 ? "🔉" : "🔊"}
        </span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          className="vsl"
          style={{
            width: 84,
            background: `linear-gradient(90deg, ${cs.color} ${volume * 100}%, rgba(255,255,255,0.1) ${volume * 100}%)`,
          }}
        />
      </div>
    </div>
  );
};

export default PlayerBar;
