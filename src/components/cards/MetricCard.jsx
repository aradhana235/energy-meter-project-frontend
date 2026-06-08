// export default function MetricCard({
//   title,
//   value,
//   unit,
//   status,
//   color
// }) {
//   return (
//     <div className="metric-card">
//       <div className="metric-title">{title}</div>

//       <div className="metric-value" style={{ color }}>
//         {value}
//         <span>{unit}</span>
//       </div>

//       <div className="metric-status">{status}</div>
//     </div>
//   );
// }
/**
 * MetricCard — top-level KPI card
 * Props: label, value, unit, icon, color, sub
 */
export default function MetricCard({ label, value, unit, icon, color, sub }) {
  return (
    <div
      style={{
        background:
          "linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))",
        border: `1px solid ${color}22`,
        borderRadius: 12,
        padding: 16,
        position: "relative",
        overflow: "hidden",
        boxShadow: `0 0 20px ${color}11`,
      }}
    >
      {/* Corner glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 80,
          height: 80,
          background: `radial-gradient(circle,${color}18,transparent 70%)`,
          borderRadius: "0 12px 0 80px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          fontSize: 11,
          color: "rgba(255,255,255,0.4)",
          marginBottom: 8,
          letterSpacing: 0.5,
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <span
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: color,
            fontFamily: "'DM Mono',monospace",
            textShadow: `0 0 20px ${color}88`,
            lineHeight: 1,
          }}
        >
          {value}
        </span>
        <span style={{ fontSize: 14, color: `${color}aa`, fontWeight: 500 }}>
          {unit}
        </span>
      </div>

      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 8 }}>
        {sub}
      </div>
    </div>
  );
}