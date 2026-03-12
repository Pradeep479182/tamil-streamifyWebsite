import React from "react";

interface ErrorScreenProps {
  message: string;
  onRetry: () => void;
}

// ─── ErrorScreen ───────────────────────────────────────────────────────────────
const ErrorScreen: React.FC<ErrorScreenProps> = ({ message, onRetry }) => (
  <div
    style={{
      height: "100vh",
      background: "#080810",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'DM Sans', sans-serif",
      color: "#fff",
      gap: 16,
    }}
  >
    <div style={{ fontSize: 48 }}>⚠️</div>
    <div
      style={{
        color: "#888",
        maxWidth: 320,
        textAlign: "center",
        lineHeight: 1.6,
        fontSize: 14,
      }}
    >
      {message}
    </div>
    <button
      onClick={onRetry}
      style={{
        padding: "10px 28px",
        borderRadius: 24,
        background: "linear-gradient(135deg, #f97316, #ef4444)",
        border: "none",
        color: "#fff",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: 14,
        fontFamily: "'DM Sans', sans-serif",
        marginTop: 8,
      }}
    >
      ↺ Retry
    </button>
  </div>
);

export default ErrorScreen;
