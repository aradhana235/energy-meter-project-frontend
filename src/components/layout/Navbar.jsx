import { useState, useEffect } from "react";

export default function Navbar() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <nav
      style={{
        background: "linear-gradient(180deg,#071525,#050d18)",
        borderBottom: "1px solid rgba(34,211,238,0.15)",
        padding: "14px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 8,
            background: "linear-gradient(135deg,#0891b2,#0e7490)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            boxShadow: "0 0 16px rgba(8,145,178,0.5)",
          }}
        >
          ⚡
        </div>
        <div>
          <div
            style={{
              fontWeight: 700,
              fontSize: 15,
              color: "#f0f9ff",
              letterSpacing: 0.3,
            }}
          >
            Alphacore Technologies Pvt Ltd
          </div>
          <div style={{ fontSize: 11, color: "rgba(34,211,238,0.6)" }}>
            Energy Monitoring System
          </div>
        </div>
      </div>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {/* Live badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 12px",
            background: "rgba(34,211,238,0.08)",
            borderRadius: 20,
            border: "1px solid rgba(34,211,238,0.2)",
          }}
        >
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#22d3ee",
              boxShadow: "0 0 8px #22d3ee",
              animation: "livePulse 1.5s infinite",
            }}
          />
          <span style={{ fontSize: 11, color: "#67e8f9", fontWeight: 600 }}>
            LIVE DATA
          </span>
        </div>

        <div
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.4)",
            fontFamily: "'DM Mono',monospace",
          }}
        >
          {time}
        </div>
      </div>

      <style>{`
        @keyframes livePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
      `}</style>
    </nav>
  );
}