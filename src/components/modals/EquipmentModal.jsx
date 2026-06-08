/**
 * EquipmentModal — hover popup panel for a feeder/equipment node
 * Props: feeder (object), onClose (fn)
 */
export default function EquipmentModal({ feeder, onClose }) {
  if (!feeder) return null;

  const statusColor =
    feeder.status === "alarm"
      ? "#ef4444"
      : feeder.status === "off"
      ? "#6b7280"
      : "#22d3ee";

  const rows = [
    ["Active Power", `${feeder.kw} kW`],
    ["Current", `${feeder.amps} A`],
    ["Voltage", feeder.voltage],
    ["Power Factor", feeder.pf || "—"],
    ["Temperature", feeder.temp],
    ["Run Hours", `${feeder.runHours} h`],
    ["Efficiency", feeder.efficiency],
    ["Frequency", "49.97 Hz"],
  ];

  return (
    <div
      style={{
        position: "absolute",
        bottom: "calc(100% + 14px)",
        left: "50%",
        transform: "translateX(-50%)",
        background: "linear-gradient(135deg,#0d1b2a,#0f2640)",
        border: `1px solid ${statusColor}55`,
        borderRadius: 12,
        padding: "14px 16px",
        minWidth: 230,
        zIndex: 100,
        boxShadow: `0 0 30px ${statusColor}33, 0 8px 32px rgba(0,0,0,0.8)`,
        pointerEvents: "auto",
      }}
    >
      {/* Arrow */}
      <div
        style={{
          position: "absolute",
          bottom: -7,
          left: "50%",
          width: 12,
          height: 12,
          background: "#0d1b2a",
          border: `1px solid ${statusColor}55`,
          borderTop: "none",
          borderLeft: "none",
          transform: "translateX(-50%) rotate(45deg)",
        }}
      />

      {/* Title row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <span style={{ fontWeight: 700, color: "#fff", fontSize: 14 }}>
          {feeder.name}
        </span>
        <span
          style={{
            fontSize: 10,
            padding: "2px 8px",
            borderRadius: 20,
            background: `${statusColor}22`,
            color: statusColor,
            border: `1px solid ${statusColor}55`,
            fontWeight: 600,
          }}
        >
          {feeder.status.toUpperCase()}
        </span>
      </div>

      {/* Data grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "6px 14px",
          fontSize: 12,
        }}
      >
        {rows.map(([k, v]) => (
          <div key={k}>
            <div
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 10,
                marginBottom: 2,
              }}
            >
              {k}
            </div>
            <div
              style={{
                color: "#e2e8f0",
                fontWeight: 500,
                fontFamily: "'DM Mono',monospace",
              }}
            >
              {v}
            </div>
          </div>
        ))}
      </div>

      {/* Phase currents */}
      <div
        style={{
          marginTop: 10,
          paddingTop: 10,
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            fontSize: 10,
            color: "rgba(255,255,255,0.35)",
            marginBottom: 6,
          }}
        >
          Phase Current (A)
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {Object.entries(feeder.phases).map(([ph, v]) => (
            <div key={ph} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: 13,
                  color:
                    ph === "R" ? "#ff6b6b" : ph === "Y" ? "#fbbf24" : "#60a5fa",
                  fontFamily: "'DM Mono',monospace",
                  fontWeight: 700,
                  textShadow:
                    ph === "R"
                      ? "0 0 10px #ff6b6b88"
                      : ph === "Y"
                      ? "0 0 10px #fbbf2488"
                      : "0 0 10px #60a5fa88",
                }}
              >
                {v}
              </div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}>
                Ph-{ph}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}