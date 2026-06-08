// import { useState } from 'react';

// export default function SingleLineDiagram({
//   devices,
//   onSelect
// }) {
//   const [activeView, setActiveView] = useState('power');
//   const [tooltip, setTooltip] = useState(null);

//   const showTooltip = (event, device) => {
//     setTooltip({
//       x: event.clientX,
//       y: event.clientY,
//       device
//     });
//   };

//   const hideTooltip = () => {
//     setTooltip(null);
//   };

//   return (
//     <div className="panel full-width">

//       <div className="panel-title">
//         Interactive Single Line Diagram
//       </div>

//       <div className="sld-controls">

//         <button
//           className={`control-btn ${activeView === 'power' ? 'active' : ''}`}
//           onClick={() => setActiveView('power')}
//         >
//           Power Flow
//         </button>

//         <button
//           className={`control-btn ${activeView === 'speed' ? 'active' : ''}`}
//           onClick={() => setActiveView('speed')}
//         >
//           Speed
//         </button>

//         <button
//           className={`control-btn ${activeView === 'energy' ? 'active' : ''}`}
//           onClick={() => setActiveView('energy')}
//         >
//           Energy
//         </button>

//       </div>

//       <div className="sld-container">

//         <svg
//           viewBox="0 0 1000 420"
//           className="sld-svg"
//         >

//           <rect
//             x="410"
//             y="20"
//             width="180"
//             height="60"
//             rx="12"
//             fill="#2563eb"
//           />

//           <text
//             x="500"
//             y="48"
//             className="sld-label"
//             fill="white"
//           >
//             MAIN INCOMER
//           </text>

//           <text
//             x="500"
//             y="68"
//             className="sld-value"
//             fill="white"
//           >
//             11kV / 415V
//           </text>

//           <line
//             x1="100"
//             y1="140"
//             x2="900"
//             y2="140"
//             className="sld-bus"
//           />

//           <line
//             x1="100"
//             y1="140"
//             x2="900"
//             y2="140"
//             className="flow-line flow-ok"
//           />

//           {devices.map((device, index) => {
//             const x = 120 + index * 210;

//             return (
//               <g
//                 key={device.id}
//                 className="sld-device"
//                 onClick={() => onSelect(device)}
//                 onMouseEnter={(e) => showTooltip(e, device)}
//                 onMouseLeave={hideTooltip}
//               >

//                 <line
//                   x1={x + 60}
//                   y1="140"
//                   x2={x + 60}
//                   y2="190"
//                   className={`flow-line ${device.status === 'warning' ? 'flow-warning' : 'flow-ok'}`}
//                 />

//                 <rect
//                   x={x}
//                   y="190"
//                   width="120"
//                   height="90"
//                   rx="12"
//                   fill="#111827"
//                   stroke={device.status === 'warning' ? '#ef4444' : '#10b981'}
//                   strokeWidth="2"
//                 />

//                 <circle
//                   cx={x + 60}
//                   cy="180"
//                   className={`sld-status-dot ${device.status === 'warning' ? 'status-warning' : 'status-ok'}`}
//                 />

//                 <text
//                   x={x + 60}
//                   y="220"
//                   className="sld-label"
//                 >
//                   {device.name}
//                 </text>

//                 <text
//                   x={x + 60}
//                   y="245"
//                   className="sld-value"
//                 >
//                   {device.kw} kW
//                 </text>

//                 <text
//                   x={x + 60}
//                   y="265"
//                   className="sld-value"
//                 >
//                   {device.current} A
//                 </text>

//               </g>
//             );
//           })}

//         </svg>

//       </div>

//       {tooltip && (
//         <div
//           className="sld-tooltip visible"
//           style={{
//             left: tooltip.x + 10,
//             top: tooltip.y + 10
//           }}
//         >

//           <div className="sld-tooltip-title">
//             {tooltip.device.name}
//           </div>

//           <div className="sld-tooltip-row">
//             <span className="sld-tooltip-label">Voltage</span>
//             <span className="sld-tooltip-value">
//               {tooltip.device.voltage} V
//             </span>
//           </div>

//           <div className="sld-tooltip-row">
//             <span className="sld-tooltip-label">Current</span>
//             <span className="sld-tooltip-value">
//               {tooltip.device.current} A
//             </span>
//           </div>

//           <div className="sld-tooltip-row">
//             <span className="sld-tooltip-label">Power</span>
//             <span className="sld-tooltip-value">
//               {tooltip.device.kw} kW
//             </span>
//           </div>

//           <div className="sld-tooltip-row">
//             <span className="sld-tooltip-label">PF</span>
//             <span className="sld-tooltip-value">
//               {tooltip.device.pf}
//             </span>
//           </div>

//         </div>
//       )}

//     </div>
//   );
// }
import { useState } from "react";
import FeederCard from "./FeederCard";

/**
 * SLDDiagram — Interactive Single Line Diagram
 * Props: feeders (array), mainData { voltage, current, activePower, energyToday }
 */
export default function SLDDiagram({ feeders, mainData }) {
  const [sldMode, setSldMode] = useState("power");

  const modeValue =
    sldMode === "power"
      ? `${mainData.activePower} kW`
      : sldMode === "panel"
      ? `${mainData.current} A`
      : `${mainData.energyToday} kWh`;

  return (
    <div>
      {/* Mode buttons */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["power", "panel", "energy"].map((m) => (
          <button
            key={m}
            onClick={() => setSldMode(m)}
            style={{
              padding: "5px 16px",
              borderRadius: 20,
              fontSize: 12,
              cursor: "pointer",
              border: "none",
              fontFamily: "'DM Sans','Segoe UI',sans-serif",
              fontWeight: sldMode === m ? 600 : 400,
              background:
                sldMode === m
                  ? "linear-gradient(90deg,#0891b2,#0e7490)"
                  : "rgba(255,255,255,0.06)",
              color: sldMode === m ? "#fff" : "rgba(255,255,255,0.45)",
              boxShadow: sldMode === m ? "0 0 12px rgba(8,145,178,0.4)" : "none",
              transition: "all 0.2s",
            }}
          >
            {m.charAt(0).toUpperCase() + m.slice(1)} Flow
          </button>
        ))}
      </div>

      {/* Diagram */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
          overflowX: "auto",
          paddingBottom: 8,
        }}
      >
        {/* Main Incomer box */}
        <div
          style={{
            background: "linear-gradient(135deg,#1e40af,#1d4ed8)",
            border: "2px solid #3b82f6",
            borderRadius: 10,
            padding: "12px 44px",
            textAlign: "center",
            boxShadow: "0 0 20px rgba(59,130,246,0.5)",
            minWidth: 210,
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 14,
              color: "#fff",
              letterSpacing: 1,
            }}
          >
            MAIN INCOMER
          </div>
          <div style={{ fontSize: 11, color: "#93c5fd", marginTop: 2 }}>
            11kV / 415V
          </div>
          <div
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.5)",
              marginTop: 4,
              fontFamily: "'DM Mono',monospace",
            }}
          >
            {modeValue}
          </div>
        </div>

        {/* Vertical stem */}
        <div
          style={{
            width: 2,
            height: 28,
            background: "linear-gradient(180deg,#22d3ee,#0891b2)",
            boxShadow: "0 0 8px #22d3ee",
          }}
        />

        {/* Busbar */}
        <div
          style={{
            width: "88%",
            height: 4,
            background: "linear-gradient(90deg,#0891b2,#22d3ee,#0891b2)",
            boxShadow: "0 0 12px rgba(34,211,238,0.5)",
            borderRadius: 2,
          }}
        />

        {/* Feeders row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            width: "88%",
            paddingTop: 0,
          }}
        >
          {feeders.map((f) => (
            <FeederCard key={f.id} feeder={f} sldMode={sldMode} />
          ))}
        </div>
      </div>

      {/* Hint */}
      <div
        style={{
          marginTop: 16,
          padding: "8px 12px",
          background: "rgba(255,255,255,0.02)",
          borderRadius: 8,
          fontSize: 11,
          color: "rgba(255,255,255,0.3)",
          textAlign: "center",
          border: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        Hover on any feeder node to view live panel data
      </div>
    </div>
  );
}