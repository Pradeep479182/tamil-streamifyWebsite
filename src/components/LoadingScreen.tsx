import React, { useEffect, useState } from "react";
import { LOADING_STEPS } from "../utils/constants";

// ─── LoadingScreen ─────────────────────────────────────────────────────────────
const LoadingScreen: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setStep((s) => (s + 1) % LOADING_STEPS.length),
      1400
    );
    return () => clearInterval(id);
  }, []);

  return (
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
        gap: 24,
      }}
    >
      {/* Floating icon */}
      <div style={{ animation: "floatAnim 3s ease-in-out infinite" }}>
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 20,
            background: "linear-gradient(135deg, #f97316, #ef4444, #ec4899)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 36,
            boxShadow: "0 0 60px #f9731666",
          }}
        >
          🎵
        </div>
      </div>

      {/* Title */}
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: "-0.03em",
          }}
        >
          Streamify
        </div>
        <div
          style={{
            fontSize: 11,
            color: "#f97316",
            fontWeight: 700,
            letterSpacing: "0.2em",
            marginTop: 3,
          }}
        >
          TAMIL EDITION
        </div>
      </div>

      {/* Step message */}
      <div style={{ color: "#555", fontSize: 13, minHeight: 20 }}>
        {LOADING_STEPS[step]}
      </div>

      {/* Dot loader */}
      <div style={{ display: "flex", gap: 8 }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#f97316",
              animation: "dotPulse 1.4s ease-in-out infinite",
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default LoadingScreen;
