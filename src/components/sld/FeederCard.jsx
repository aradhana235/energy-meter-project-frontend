import { useState } from "react";
import EquipmentModal from "../modals/EquipmentModal";

/**
 * FeederCard — single equipment node in the SLD diagram
 * Props: feeder (object), sldMode ('power' | 'panel' | 'energy')
 */
export default function FeederCard({ feeder, sldMode }) {
  const [hovered, setHovered] = useState(false);

  const statusColor =
    feeder.status === "alarm"
      ? "#ef4444"
      : feeder.status === "off"
      ? "#dde4f1"
      : "#22d3ee";

  const connColor =
    feeder.status === "alarm"
      ? "#fbbf24"
      : feeder.status === "off"
      ? "#6b7280"
      : "#22d3ee";

  const displayValue =
    feeder.status === "off"
      ? "OFF"
      : sldMode === "power"
      ? `${feeder.kw} kW`
      : sldMode === "panel"
      ? `${feeder.amps} A`
      : `${(feeder.kw * 8.5).toFixed(0)} kWh`;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Connector line from busbar */}
      <div
        style={{
          width: 2,
          height: 40,
          background: `linear-gradient(180deg,${connColor},${connColor}88)`,
          boxShadow: feeder.status !== "off" ? `0 0 6px ${connColor}` : "none",
        }}
      />

      {/* Connection dot */}
      <div
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: connColor,
          boxShadow: feeder.status !== "off" ? `0 0 10px ${connColor}` : "none",
          marginBottom: 4,
        }}
      />

      {/* Hover panel */}
      {hovered && <EquipmentModal feeder={feeder} />}

      {/* Equipment box */}
      <div
        style={{
          background:
            feeder.status === "alarm"
              ? "linear-gradient(135deg,#1a0000,#2d0000)"
              : feeder.status === "off"
              ? "rgba(255,255,255,0.04)"
              : "linear-gradient(135deg,#071a26,#0d2a3d)",
          border: `1.5px solid ${statusColor}`,
          borderRadius: 10,
          padding: "10px 14px",
          textAlign: "center",
          cursor: "pointer",
          minWidth: 100,
          transition: "all 0.2s",
          boxShadow:
            feeder.status !== "off"
              ? `0 0 14px ${statusColor}44, inset 0 0 20px ${statusColor}08`
              : "none",
          transform: hovered ? "scale(1.06)" : "scale(1)",
        }}
      >
        <div style={{ fontSize: 18, marginBottom: 4 }}>{feeder.icon}</div>
        <div style={{ fontWeight: 700, fontSize: 12, color: "#fff" }}>
          {feeder.name}
        </div>
        <div
          style={{
            fontSize: 11,
            color: feeder.status === "off" ? "#888" : "#22d3ee",
            fontFamily: "'DM Mono',monospace",
            marginTop: 4,
          }}
        >
          {displayValue}
        </div>
        <div
          style={{
            fontSize: 10,
            color: "rgba(255,255,255,0.35)",
            fontFamily: "'DM Mono',monospace",
          }}
        >
          {feeder.status === "off" ? "—" : `${feeder.amps} A`}
        </div>
        {feeder.status === "alarm" && (
          <div
            style={{
              marginTop: 5,
              fontSize: 9,
              color: "#ff4444",
              background: "rgba(255,68,68,0.1)",
              borderRadius: 4,
              padding: "2px 6px",
              fontWeight: 600,
            }}
          >
            ⚠ ALARM
          </div>
        )}
      </div>
    </div>
  );
}