/**
 * VoltageChart — Sparkline trend for Phase R, Y, B voltages
 * Props: data { R: [], Y: [], B: [] }
 */
export default function VoltageChart({ data }) {
  const timeLabels = ["1AM", "4AM", "8AM", "12PM", "4PM", "8PM"];
  const colors = { R: "#ff6b6b", Y: "#fbbf24", B: "#60a5fa" };
  const phases = ["R", "Y", "B"];

  const allVals = [...(data.R || []), ...(data.Y || []), ...(data.B || [])];
  const min = Math.min(...allVals) - 5;
  const max = Math.max(...allVals) + 5;
  const W = 400, H = 80;

  const toX = (i, len) => (i / (len - 1)) * W;
  const toY = (v) => H - ((v - min) / (max - min)) * H;
  const pathD = (arr) =>
    arr.map((v, i) => `${i === 0 ? "M" : "L"}${toX(i, arr.length)},${toY(v)}`).join(" ");

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12,
        padding: 16,
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>
          Voltage Trend
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {phases.map((ph) => (
            <div
              key={ph}
              style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "rgba(255,255,255,0.5)" }}
            >
              <div
                style={{
                  width: 20,
                  height: 2,
                  background: colors[ph],
                  borderRadius: 1,
                  boxShadow: `0 0 6px ${colors[ph]}`,
                }}
              />
              Phase {ph}
            </div>
          ))}
        </div>
      </div>

      {/* SVG Sparkline */}
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: H }}>
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1={0} y1={H * f} x2={W} y2={H * f}
            stroke="rgba(100,200,255,0.08)"
            strokeWidth={1}
          />
        ))}
        {phases.map((ph) =>
          data[ph]?.length ? (
            <path
              key={ph}
              d={pathD(data[ph])}
              fill="none"
              stroke={colors[ph]}
              strokeWidth={1.5}
              opacity={0.9}
            />
          ) : null
        )}
      </svg>

      {/* Time axis */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
        {timeLabels.map((l) => (
          <span key={l} style={{ fontSize: 10, color: "rgba(255,255,255,0.25)" }}>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}