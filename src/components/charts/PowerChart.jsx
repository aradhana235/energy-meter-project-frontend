/**
 * PowerChart — Power Triangle gauge rings + weekly energy bar chart
 * Props:
 *   powerTriangle: { active, reactive, apparent }
 *   powerFactor: number
 *   frequency: number
 *   energyWeek: [{ day, kwh }]
 */

function GaugeRing({ value, max, color, label, size = 130 }) {
  const r = 48, cx = 65, cy = 65;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(value / max, 1);
  const dash = circ * pct;
  const gap = circ - dash;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <svg width={size} height={size} viewBox="0 0 130 130">
        <circle cx={cx} cy={cy} r={r} fill="none"
          stroke="rgba(255,255,255,0.06)" strokeWidth={9} />
        <circle cx={cx} cy={cy} r={r} fill="none"
          stroke={color} strokeWidth={9}
          strokeDasharray={`${dash} ${gap}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${cx} ${cy})`}
          style={{ filter: `drop-shadow(0 0 8px ${color}88)` }}
        />
        <text x={cx} y={cy - 5} textAnchor="middle"
          fill={color} fontSize={24} fontWeight={700} fontFamily="'DM Mono',monospace">
          {value}
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle"
          fill="rgba(255,255,255,0.4)" fontSize={10} fontFamily="sans-serif">
          {label}
        </text>
      </svg>
    </div>
  );
}

function WeeklyBarChart({ data }) {
  const max = Math.max(...data.map((d) => d.kwh));
  const target = 1900;

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 110, padding: "0 4px" }}>
      {data.map((d, i) => {
        const pct = d.kwh / max;
        const over = d.kwh > target;
        return (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Mono',monospace" }}>
              {(d.kwh / 1000).toFixed(1)}k
            </div>
            <div
              style={{
                width: "100%",
                height: pct * 72,
                background: over
                  ? "linear-gradient(180deg,#ff6b6b,#ef4444)"
                  : "linear-gradient(180deg,#22d3ee,#0891b2)",
                borderRadius: "3px 3px 0 0",
                boxShadow: over ? "0 0 10px #ff444466" : "0 0 10px #22d3ee44",
                transition: "height 0.5s ease",
              }}
            />
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>{d.day}</div>
          </div>
        );
      })}
    </div>
  );
}

export default function PowerChart({ powerTriangle, powerFactor, frequency, energyWeek }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>

      {/* Power Triangle */}
      <div style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12,
        padding: 16,
      }}>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 16,
          letterSpacing: 0.5, textTransform: "uppercase" }}>
          Power Triangle
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
          <GaugeRing value={powerTriangle.active} max={150} color="#22d3ee" label="Active kW" />
          <GaugeRing value={powerTriangle.reactive} max={150} color="#818cf8" label="Reactive kVAR" />
          <GaugeRing value={powerTriangle.apparent} max={150} color="#34d399" label="Apparent kVA" />
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 12,
          fontSize: 12, color: "rgba(255,255,255,0.4)" }}>
          <span>
            PF:{" "}
            <span style={{ color: "#22d3ee", fontFamily: "'DM Mono',monospace", fontWeight: 700 }}>
              {powerFactor}
            </span>
          </span>
          <span>
            Hz:{" "}
            <span style={{ color: "#fbbf24", fontFamily: "'DM Mono',monospace", fontWeight: 700 }}>
              {frequency}
            </span>
          </span>
        </div>
      </div>

      {/* Weekly Energy */}
      <div style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12,
        padding: 16,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: 0.5, textTransform: "uppercase" }}>
            Daily Energy — Last 7 Days
          </div>
          <div style={{ fontSize: 10, padding: "2px 8px", background: "rgba(34,211,238,0.1)",
            color: "#22d3ee", borderRadius: 10, border: "1px solid rgba(34,211,238,0.2)" }}>
            On Target ✓
          </div>
        </div>
        <WeeklyBarChart data={energyWeek} />
        <div style={{ marginTop: 10, fontSize: 11, color: "rgba(255,255,255,0.3)" }}>
          Avg 1,601 kWh/day · ↓4.2% below baseline · Savings ₹3,210/week
        </div>
      </div>

    </div>
  );
}