
// import { useState } from "react";
// const navItems = [
//   { id: "overview", label: "Overview", icon: "⊞" },
//   // { id: "trends", label: "Meters", icon: "↗" },
//   { id: "sld", label: "Single Line Diagram", icon: "⟁" },
//   { id: "alarms", label: "Alarms", icon: "⚠" },
// ];

// export default function Sidebar({
//   activeTab,
//   onTabChange,
//   meters=[],
//   onMeterSelect,
// }) {
//   const [metersOpen, setMetersOpen] = useState(true);

// // const meters = [
// //   "D-7 panel1",
// //   "MFM-1",
// //   "test123",
// //   "D-7 panel",
// //   "D-7 panel11",
// // ];
//   return (
//     <aside
//       style={{
//         width: 220,
//         background: "linear-gradient(180deg,#071525,#050d18)",
//         borderRight: "1px solid rgba(255,255,255,0.06)",
//         padding: "20px 12px",
//         display: "flex",
//         flexDirection: "column",
//         gap: 4,
//         minHeight: "calc(100vh - 67px)",
//         flexShrink: 0,
//       }}
//     >
//       <div
//         style={{
//           fontSize: 10,
//           textTransform: "uppercase",
//           letterSpacing: 1,
//           color: "rgba(255,255,255,0.25)",
//           padding: "0 10px",
//           marginBottom: 8,
//         }}
//       >
//         Navigation
//       </div>

//       {navItems.map((item) => {
//         const active = activeTab === item.id;
//         return (
//           <button
//             key={item.id}
//             onClick={() => onTabChange(item.id)}
//             style={{
//               display: "flex",
//               alignItems: "center",
//               gap: 10,
//               padding: "10px 12px",
//               borderRadius: 8,
//               border: "none",
//               cursor: "pointer",
//               background: active
//                 ? "linear-gradient(90deg,rgba(34,211,238,0.15),rgba(34,211,238,0.05))"
//                 : "transparent",
//               borderLeft: active
//                 ? "2px solid #22d3ee"
//                 : "2px solid transparent",
//               color: active ? "#22d3ee" : "rgba(255,255,255,0.45)",
//               fontFamily: "'DM Sans','Segoe UI',sans-serif",
//               fontSize: 13,
//               fontWeight: active ? 600 : 400,
//               textAlign: "left",
//               transition: "all 0.18s",
//               width: "100%",
//             }}
//           >
//             <span style={{ fontSize: 16 }}>{item.icon}</span>
//             {item.label}
//           </button>
//         );
//       })}
// {/* Meters Tree */}

// <div
//   onClick={() => setMetersOpen(!metersOpen)}
//   style={{
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "10px 12px",
//     cursor: "pointer",
//     color: "#94a3b8",
//     fontSize: 13,
//     borderRadius: 8,
//   }}
// >
//   <span>↗ Meters</span>
//   <span>{metersOpen ? "▾" : "▸"}</span>
// </div>

// {metersOpen && (
//   <div style={{ marginLeft: 16 }}>
//     {/* {meters.map((meter) => (
//      <button
//   key={meter}
//   onClick={() => onMeterSelect(meter)}
//   style={{
//           width: "100%",
//           textAlign: "left",
//           background: "transparent",
//           border: "none",
//           color: "#cbd5e1",
//           padding: "8px 12px",
//           cursor: "pointer",
//           borderRadius: 6,
//           fontSize: 12,
//         }}
//       >
//         • {meter}
//       </button>
//     ))} */}
// {meters.map((meter) => (
//   <button
//     key={meter.id}
//     // onClick={() => onMeterSelect(meter)}
//     onClick={() => {
//   onMeterSelect(meter);
//   onTabChange("meter");
// }}
//     style={{
//       width: "100%",
//       textAlign: "left",
//       background: "transparent",
//       border: "none",
//       color: "#cbd5e1",
//       padding: "8px 12px",
//       cursor: "pointer",
//       borderRadius: 6,
//       fontSize: 12,
//     }}
//   >
//     • {meter.name}
//   </button>
// ))}

//   </div>
// )}
//       {/* Bottom status */}
//       <div style={{ marginTop: "auto", padding: "12px 10px 0" }}>
//         <div
//           style={{
//             background: "rgba(34,211,238,0.05)",
//             border: "1px solid rgba(34,211,238,0.15)",
//             borderRadius: 8,
//             padding: "10px 12px",
//           }}
//         >
//           <div
//             style={{
//               fontSize: 10,
//               color: "rgba(255,255,255,0.3)",
//               marginBottom: 6,
//               textTransform: "uppercase",
//               letterSpacing: 0.5,
//             }}
//           >
//             Connection
//           </div>
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               gap: 6,
//               fontSize: 12,
//               color: "#34d399",
//             }}
//           >
//             <div
//               style={{
//                 width: 6,
//                 height: 6,
//                 borderRadius: "50%",
//                 background: "#34d399",
//                 boxShadow: "0 0 6px #34d399",
//               }}
//             />
//             Modbus TCP · Active
//           </div>
//           <div
//             style={{
//               fontSize: 10,
//               color: "rgba(255,255,255,0.25)",
//               marginTop: 4,
//             }}
//           >
//             192.168.1.105:502
//           </div>
//         </div>
//       </div>
//     </aside>
//   );
// }

import { useState } from "react";

/**
 * Sidebar.jsx
 * Props:
 *   activeTab    — current active tab id
 *   onTabChange  — fn(tabId)
 *   isOpen       — boolean (mobile drawer open state)
 *   onToggle     — fn() to close drawer
 *   meters       — array of { id, name } objects from API
 *   onMeterSelect — fn(meter)
 */

const navItems = [
  { id: "overview", label: "Overview",            icon: "⊞" },
  { id: "sld",      label: "Single Line Diagram", icon: "⟁" },
  { id: "alarms",   label: "Alarms",              icon: "⚠" },
];
export default function Sidebar({
  activeTab,
  onTabChange,
  isOpen,
  onToggle,
  meters = [],
  onMeterSelect,
}) {
  const [metersOpen, setMetersOpen] = useState(true);
const [collapsed, setCollapsed] = useState(false); 
  const handleNav = (id) => {
    onTabChange(id);
    if (isOpen) onToggle();   // close drawer on mobile after selection
  };

  const handleMeter = (meter) => {
    onMeterSelect(meter);
    onTabChange("meter");
    if (isOpen) onToggle();
  };

  return (
    <>
      {/* ── Mobile backdrop ── */}
      {isOpen && (
        <div
          onClick={onToggle}
          style={{
            position: "fixed", inset: 0, zIndex: 40,
            background: "rgba(0,0,0,0.55)",
            display: "none",            /* shown only on mobile via CSS */
          }}
          className="sidebar-backdrop"
        />
      )}

      {/* <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}> */}
      <aside
      
  className={`sidebar
    ${isOpen ? "sidebar-open" : ""}
    ${collapsed ? "sidebar-collapsed" : ""}
  `}
>
<button
  onClick={() => setCollapsed(!collapsed)}
  style={{
    background: "transparent",
    border: "none",
    color: "#94a3b8",
    cursor: "pointer",
    marginBottom: 20,
    fontSize: 18,
    alignSelf: collapsed ? "center" : "flex-end",
  }}
>
  {collapsed ? "☰" : "⌞ ⌝"}
</button>
        {/* ── Close button (mobile only) ── */}
        <button
          onClick={onToggle}
          className="sidebar-close-btn"
          style={{
            display: "none",            /* shown on mobile via CSS */
            alignSelf: "flex-end",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff", borderRadius: 8,
            padding: "4px 10px", cursor: "pointer",
            fontSize: 16, marginBottom: 10,
            fontFamily: "inherit",
          }}
        >✕</button>

        {/* ── Section label ── */}
        {/* <div style={{
          fontSize: 10, textTransform: "uppercase", letterSpacing: 1,
          color: "rgba(255,255,255,0.25)", padding: "0 10px", marginBottom: 8,
        }}>
          Navigation
        </div> */}
        {!collapsed && (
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
)}

        {/* ── Main nav items ── */}
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              style={{
                display: "flex", alignItems: "center", gap: collapsed ? 0 : 10,
                padding: "10px 12px", borderRadius: 8,
                border: "none", cursor: "pointer",
                background: active
                  ? "linear-gradient(90deg,rgba(34,211,238,0.15),rgba(34,211,238,0.05))"
                  : "transparent",
                borderLeft: active ? "2px solid #22d3ee" : "2px solid transparent",
                color: active ? "#22d3ee" : "rgba(255,255,255,0.45)",
                fontFamily: "'DM Sans','Segoe UI',sans-serif",
                fontSize: 13, fontWeight: active ? 600 : 400,
                textAlign: "left", transition: "all 0.18s", width: "100%",
              }}
            >
              {/* <span style={{ fontSize: 16 }}>{item.icon}</span>
              {item.label} */}
              <span style={{ fontSize: 16 }}>{item.icon}</span>

{!collapsed && item.label}
            </button>
          );
        })}
        {!collapsed && (
  <>

        {/* ── Meters expandable section ── */}
        <div
          onClick={() => setMetersOpen((o) => !o)}
          style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between",
            padding: "10px 12px", cursor: "pointer",
            color: "#94a3b8", fontSize: 13, borderRadius: 8,
            userSelect: "none",
            marginTop: 4,
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 16 }}>↗</span> Meters
            {meters.length > 0 && (
              <span style={{
                fontSize: 10, padding: "1px 6px", borderRadius: 10,
                background: "rgba(34,211,238,0.15)", color: "#22d3ee",
                fontWeight: 600,
              }}>{meters.length}</span>
            )}
          </span>
          <span style={{ fontSize: 11, opacity: 0.6 }}>{metersOpen ? "▾" : "▸"}</span>
        </div>

        {metersOpen && (
          <div style={{ marginLeft: 12, display: "flex", flexDirection: "column", gap: 2 }}>
            {meters.length === 0 ? (
              <div style={{
                fontSize: 11, color: "rgba(255,255,255,0.25)",
                padding: "6px 12px",
              }}>No meters found</div>
            ) : (
              meters.map((meter) => {
                const active = activeTab === "meter";   // highlight when on meter view
                return (
                  <button
                    key={meter.id}
                    onClick={() => handleMeter(meter)}
                    style={{
                      width: "100%", textAlign: "left",
                      background: "transparent",
                      border: "none", borderRadius: 6,
                      color: "#cbd5e1", padding: "7px 12px",
                      cursor: "pointer", fontSize: 12,
                      fontFamily: "'DM Sans','Segoe UI',sans-serif",
                      transition: "background 0.15s, color 0.15s",
                      display: "flex", alignItems: "center", gap: 8,
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = "rgba(34,211,238,0.08)";
                      e.currentTarget.style.color = "#22d3ee";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "#cbd5e1";
                    }}
                  >
                    
                    <span style={{
                      width: 6, height: 6, borderRadius: "50%",
                      background: "#22d3ee", flexShrink: 0,
                      boxShadow: "0 0 4px #22d3ee",
                    }}/>
                    {meter.name}
                  </button>
                );
              })
            )}
            
          </div>
        )}
        </>
)}

        {/* ── Bottom connection status ── */}
        <div style={{ marginTop: "auto", padding: "12px 10px 0" }}>
          <div style={{
            background: "rgba(34,211,238,0.05)",
            border: "1px solid rgba(34,211,238,0.15)",
            borderRadius: 8, padding: "10px 12px",
          }}>
            <div style={{
              fontSize: 10, color: "rgba(255,255,255,0.3)",
              marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5,
            }}>Connection</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#34d399" }}>
              <div style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "#34d399", boxShadow: "0 0 6px #34d399",
              }}/>
              Modbus TCP · Active
            </div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", marginTop: 4 }}>
              192.168.1.105:502
            </div>
          </div>
        </div>
      </aside>

      {/* ── Sidebar CSS ── */}
      <style>{`
        .sidebar {
          width: 220px;
          min-height: calc(100vh - 67px);
          background: linear-gradient(180deg,#071525,#050d18);
          border-right: 1px solid rgba(255,255,255,0.06);
          padding: 20px 12px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex-shrink: 0;
          position: relative;
          transition: transform 0.25s ease;
          z-index: 41;
        }
.sidebar-collapsed {
  width: 70px;
}
        /* ── Mobile: drawer behaviour ── */
        @media (max-width: 768px) {
          .sidebar {
            position: fixed;
            top: 0; left: 0;
            width: 250px;
            height: 100vh;
            min-height: 100vh;
            transform: translateX(-100%);
            box-shadow: 4px 0 32px rgba(0,0,0,0.7);
            padding-top: 16px;
            overflow-y: auto;
          }
          .sidebar.sidebar-open       { transform: translateX(0); }
          .sidebar-backdrop           { display: block !important; }
          .sidebar-close-btn          { display: flex !important; }
          .hamburger-btn              { display: flex !important; }
        }
      `}</style>
    </>
  );
}