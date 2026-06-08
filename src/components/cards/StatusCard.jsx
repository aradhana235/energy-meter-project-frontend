/**
 * StatusCard — Phase voltage/current display (R, Y, B)
 * Props: title, data (object {R, Y, B}), unit
 */
export default function StatusCard({ title, data, unit }) {
  const phaseColors = {
    R: { bg: "rgba(239,68,68,0.08)", border: "rgba(239,68,68,0.3)", text: "#ff6b6b", glow: "#ff6b6b" },
    Y: { bg: "rgba(251,191,36,0.08)", border: "rgba(251,191,36,0.3)", text: "#fbbf24", glow: "#fbbf24" },
    B: { bg: "rgba(96,165,250,0.08)", border: "rgba(96,165,250,0.3)", text: "#60a5fa", glow: "#60a5fa" },
  };

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12,
        padding: 16,
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: "rgba(255,255,255,0.4)",
          marginBottom: 12,
          letterSpacing: 0.5,
          textTransform: "uppercase",
        }}
      >
        {title}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
        {Object.entries(data).map(([ph, val]) => {
          const c = phaseColors[ph];
          return (
            <div
              key={ph}
              style={{
                background: c.bg,
                border: `1px solid ${c.border}`,
                borderRadius: 8,
                padding: "10px 8px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: "rgba(255,255,255,0.4)",
                  marginBottom: 6,
                  fontWeight: 500,
                }}
              >
                Phase {ph}
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  fontFamily: "'DM Mono',monospace",
                  color: c.text,
                  textShadow: `0 0 15px ${c.glow}88`,
                  lineHeight: 1,
                }}
              >
                {val}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: "rgba(255,255,255,0.3)",
                  marginTop: 4,
                }}
              >
                {unit}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}