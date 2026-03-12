import React from "react";

interface TopBarProps {
  search: string;
  onSearchChange: (value: string) => void;
}

// ─── TopBar ────────────────────────────────────────────────────────────────────
const TopBar: React.FC<TopBarProps> = ({ search, onSearchChange }) => (
  <div
    style={{
      padding: "13px 20px",
      display: "flex",
      alignItems: "center",
      gap: 14,
      borderBottom: "1px solid rgba(255,255,255,0.04)",
      flexShrink: 0,
    }}
  >
    {/* Back / Forward buttons */}
    <div style={{ display: "flex", gap: 5 }}>
      {["←", "→"].map((arrow, i) => (
        <button
          key={i}
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            border: "none",
            background: "rgba(255,255,255,0.06)",
            color: "#777",
            cursor: "pointer",
            fontSize: 12,
          }}
        >
          {arrow}
        </button>
      ))}
    </div>

    {/* Search input */}
    <div style={{ position: "relative", flex: 1, maxWidth: 380 }}>
      <span
        style={{
          position: "absolute",
          left: 10,
          top: "50%",
          transform: "translateY(-50%)",
          color: "#444",
          fontSize: 14,
          pointerEvents: "none",
        }}
      >
        ⌕
      </span>
      <input
        type="text"
        placeholder="Search Tamil songs, artists…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{
          width: "100%",
          padding: "7px 12px 7px 30px",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 8,
          color: "#fff",
          fontSize: 13,
          outline: "none",
          fontFamily: "'DM Sans', sans-serif",
        }}
      />
    </div>

    {/* User avatar */}
    <div style={{ marginLeft: "auto" }}>
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #f97316, #ec4899)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: 12,
          cursor: "pointer",
        }}
      >
        T
      </div>
    </div>
  </div>
);

export default TopBar;
