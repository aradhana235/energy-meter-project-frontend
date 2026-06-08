/**
 * AlarmTable — Active alarms and events list
 * Props: alarms (array of { level, msg, time, feeder, color })
 */
export default function AlarmTable({ alarms }) {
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
          fontSize: 13,
          fontWeight: 600,
          color: "#e2e8f0",
          marginBottom: 16,
        }}
      >
        Active Alarms &amp; Events
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {alarms.map((a, i) => (
          <div
            key={i}
            style={{
              background: `${a.color}08`,
              border: `1px solid ${a.color}33`,
              borderLeft: `3px solid ${a.color}`,
              borderRadius: 8,
              padding: "12px 16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  fontSize: 10,
                  padding: "2px 8px",
                  borderRadius: 10,
                  background: `${a.color}22`,
                  color: a.color,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                {a.level}
              </span>
              <div>
                <div style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 500 }}>
                  {a.msg}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.35)",
                    marginTop: 2,
                  }}
                >
                  Feeder: {a.feeder}
                </div>
              </div>
            </div>
            <div
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.3)",
                fontFamily: "'DM Mono',monospace",
                whiteSpace: "nowrap",
              }}
            >
              {a.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}