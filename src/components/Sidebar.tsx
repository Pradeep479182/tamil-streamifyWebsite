import React from "react";
import { NAV_ITEMS, DEFAULT_PLAYLISTS } from "../utils/constants";

interface SidebarProps {
  activeNav: string;
  onNavChange: (id: string) => void;
  songCount: number;
}

// ─── Sidebar ───────────────────────────────────────────────────────────────────
const Sidebar: React.FC<SidebarProps> = ({ activeNav, onNavChange, songCount }) => (
  <aside
    style={{
      width: 232,
      flexShrink: 0,
      display: "flex",
      flexDirection: "column",
      gap: 8,
    }}
  >
    {/* ── Logo + Navigation ── */}
    <div
      style={{
        background: "#111119",
        borderRadius: 12,
        padding: "18px 14px",
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 11,
            background: "linear-gradient(135deg, #f97316 0%, #ef4444 50%, #ec4899 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            boxShadow: "0 4px 14px #f9731655",
          }}
        >
          ♫
        </div>
        <div>
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 17,
              fontWeight: 800,
              lineHeight: 1.1,
            }}
          >
            Streamify
          </div>
          <div
            style={{
              fontSize: 9,
              color: "#f97316",
              fontWeight: 700,
              letterSpacing: "0.15em",
            }}
          >
            TAMIL EDITION
          </div>
        </div>
      </div>

      {/* Nav items */}
      {NAV_ITEMS.map((item) => (
        <div
          key={item.id}
          className="nitem"
          onClick={() => onNavChange(item.id)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "9px 10px",
            borderRadius: 8,
            cursor: "pointer",
            marginBottom: 2,
            transition: "all 0.15s",
            background:
              activeNav === item.id ? "rgba(249,115,22,0.14)" : "transparent",
            color: activeNav === item.id ? "#f97316" : "#777",
            fontWeight: activeNav === item.id ? 600 : 400,
            fontSize: 13,
          }}
        >
          <span style={{ fontSize: 16, width: 18, textAlign: "center" }}>
            {item.icon}
          </span>
          {item.label}
        </div>
      ))}
    </div>

    {/* ── Playlists ── */}
    <div
      style={{
        background: "#111119",
        borderRadius: 12,
        padding: "14px",
        flex: 1,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <span
          style={{
            fontSize: 10,
            color: "#444",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Playlists
        </span>
        <span style={{ color: "#f97316", fontSize: 18, cursor: "pointer" }}>
          +
        </span>
      </div>

      <div style={{ overflow: "auto", flex: 1 }}>
        {DEFAULT_PLAYLISTS.map((pl) => (
          <div
            key={pl.id}
            className="nitem"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 8px",
              borderRadius: 8,
              cursor: "pointer",
              marginBottom: 2,
              transition: "all 0.15s",
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 7,
                background: "rgba(249,115,22,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                flexShrink: 0,
              }}
            >
              {pl.icon}
            </div>
            <span style={{ fontSize: 12, color: "#bbb", fontWeight: 500 }}>
              {pl.name}
            </span>
          </div>
        ))}
      </div>

      {/* Live status */}
      <div
        style={{
          marginTop: "auto",
          paddingTop: 10,
          borderTop: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "#22c55e",
            animation: "pulse 2.5s ease infinite",
          }}
        />
        <span style={{ fontSize: 11, color: "#444" }}>
          {songCount} songs via Deezer API
        </span>
      </div>
    </div>
  </aside>
);

export default Sidebar;
