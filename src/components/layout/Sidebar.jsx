const navItems = [
  { id: "overview", label: "Overview", icon: "⊞" },
  { id: "trends", label: "Trends", icon: "↗" },
  { id: "sld", label: "Single Line Diagram", icon: "⟁" },
  { id: "alarms", label: "Alarms", icon: "⚠" },
];

export default function Sidebar({ activeTab, onTabChange }) {
  return (
    <aside
      style={{
        width: 220,
        background: "linear-gradient(180deg,#071525,#050d18)",
        borderRight: "1px solid rgba(255,255,255,0.06)",
        padding: "20px 12px",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        minHeight: "calc(100vh - 67px)",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          fontSize: 10,
          textTransform: "uppercase",
          letterSpacing: 1,
          color: "rgba(255,255,255,0.25)",
          padding: "0 10px",
          marginBottom: 8,
        }}
      >
        Navigation
      </div>

      {navItems.map((item) => {
        const active = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              background: active
                ? "linear-gradient(90deg,rgba(34,211,238,0.15),rgba(34,211,238,0.05))"
                : "transparent",
              borderLeft: active
                ? "2px solid #22d3ee"
                : "2px solid transparent",
              color: active ? "#22d3ee" : "rgba(255,255,255,0.45)",
              fontFamily: "'DM Sans','Segoe UI',sans-serif",
              fontSize: 13,
              fontWeight: active ? 600 : 400,
              textAlign: "left",
              transition: "all 0.18s",
              width: "100%",
            }}
          >
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            {item.label}
          </button>
        );
      })}

      {/* Bottom status */}
      <div style={{ marginTop: "auto", padding: "12px 10px 0" }}>
        <div
          style={{
            background: "rgba(34,211,238,0.05)",
            border: "1px solid rgba(34,211,238,0.15)",
            borderRadius: 8,
            padding: "10px 12px",
          }}
        >
          <div
            style={{
              fontSize: 10,
              color: "rgba(255,255,255,0.3)",
              marginBottom: 6,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            Connection
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              color: "#34d399",
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#34d399",
                boxShadow: "0 0 6px #34d399",
              }}
            />
            Modbus TCP · Active
          </div>
          <div
            style={{
              fontSize: 10,
              color: "rgba(255,255,255,0.25)",
              marginTop: 4,
            }}
          >
            192.168.1.105:502
          </div>
        </div>
      </div>
    </aside>
  );
}