// import { Bar } from 'react-chartjs-2';
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend
// } from 'chart.js';

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend
// );

// export default function EnergyChart() {
//   const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
//   const energyData = [1920, 1845, 1782, 1891, 1756, 1824, 1847];

//   const options = {
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: { display: false },
//       tooltip: {
//         backgroundColor: '#fdfdfd',
//         borderColor: '#2a3148',
//         borderWidth: 1,
//         padding: 12,
//         callbacks: {
//           label: (context) => `${context.parsed.y.toLocaleString()} kWh`
//         }
//       }
//     },
//     scales: {
//       y: {
//         beginAtZero: false,
//         min: 1500,
//         max: 2000,
//         grid: { color: 'rgba(255, 255, 255, 0.05)' },
//         ticks: {
//           font: { size: 11 },
//           color: '#edf1f8',
//           callback: (value) => value.toLocaleString() + ' kWh'
//         }
//       },
//       x: {
//         grid: { display: false },
//         ticks: { 
//           font: { size: 11 },
//           color: '#dfe4ec'
//         }
//       }
//     }
//   };

//   const data = {
//     labels: days,
//     datasets: [{
//       label: 'Energy Consumption (kWh)',
//       data: energyData,
//       backgroundColor: energyData.map(val => 
//         val < 1800 ? 'rgba(16, 185, 129, 0.8)' : 'rgba(59, 130, 246, 0.8)'
//       ),
//       borderRadius: 8,
//       borderSkipped: false
//     }]
//   };

//   return (
//     <div className="panel">
//       <div className="panel-header">
//         <div className="panel-title">📊 Daily Energy Consumption — Last 7 Days</div>
//         <div className="panel-actions">
//           <button className="btn">Export CSV</button>
//         </div>
//       </div>
//       <div className="panel-body">
//         <div className="chart-wrapper" style={{ height: '320px' }}>
//           <Bar options={options} data={data} />
//         </div>
//         <div className="alert alert-success" style={{ marginTop: '1.5rem', marginBottom: 0 }}>
//           <div className="alert-icon">✅</div>
//           <div className="alert-content">
//             <h4>Energy Efficiency: On Target</h4>
//             <p>
//               Average consumption: 1,854 kWh/day | 4.2% below baseline of 1,935 kWh/day | Savings: ₹3,240/week
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// // import {
// //   ResponsiveContainer,
// //   BarChart,
// //   Bar,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   CartesianGrid
// // } from 'recharts';

// // export default function EnergyChart({ data }) {
// //   return (
// //     <div className="panel chart-panel full-width">
// //       <div className="panel-title">
// //         Daily Energy Consumption
// //       </div>

// //       <ResponsiveContainer width="100%" height={300}>
// //         <BarChart data={data}>
// //           <CartesianGrid stroke="#1f2937" />

// //           <XAxis dataKey="day" stroke="#9ca3af" />

// //           <YAxis stroke="#9ca3af" />

// //           <Tooltip />

// //           <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} />
// //         </BarChart>
// //       </ResponsiveContainer>
// //     </div>
// //   );
// // }


import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  ReferenceLine,
} from "recharts";

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
function EnergyTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const val = payload[0].value;
  const baseline = 1935;
  const diff = val - baseline;
  const saved = Math.abs(diff);
  const rupees = Math.round(saved * 8.5); // ₹8.5 per kWh approx

  return (
    <div style={{
      background: "linear-gradient(135deg,#0d1b2a,#0f2640)",
      border: "1px solid rgba(34,211,238,0.2)",
      borderRadius: 10, padding: "12px 16px",
      fontFamily: "'DM Sans',sans-serif",
      boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
      minWidth: 180,
    }}>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: "#22d3ee",
        fontFamily: "'DM Mono',monospace", marginBottom: 6 }}>
        {val.toLocaleString()} <span style={{ fontSize: 13, color: "rgba(34,211,238,0.6)" }}>kWh</span>
      </div>
      <div style={{ height: 1, background: "rgba(255,255,255,0.07)", marginBottom: 8 }} />
      <div style={{ fontSize: 11, color: diff < 0 ? "#34d399" : "#f87171" }}>
        {diff < 0 ? "▼" : "▲"} {saved.toLocaleString()} kWh vs baseline
      </div>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 3 }}>
        {diff < 0 ? `₹${rupees.toLocaleString()} saved` : `₹${rupees.toLocaleString()} extra`}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function EnergyChart({ weekData }) {
  // Accept prop or fall back to defaults
  const days = weekData ?? [
    { day: "Mon", kwh: 1920 },
    { day: "Tue", kwh: 1845 },
    { day: "Wed", kwh: 1782 },
    { day: "Thu", kwh: 1891 },
    { day: "Fri", kwh: 1756 },
    { day: "Sat", kwh: 1824 },
    { day: "Sun", kwh: 1847 },
  ];

  const baseline = 1935;
  const avg = Math.round(days.reduce((s, d) => s + d.kwh, 0) / days.length);
  const totalSaved = days.reduce((s, d) => s + Math.max(0, baseline - d.kwh), 0);
  const rupeesSaved = Math.round(totalSaved * 8.5 * 7);
  const pctBelow = (((baseline - avg) / baseline) * 100).toFixed(1);
  const onTarget = avg < baseline;

  const handleExport = () => {
    const csv = ["Day,kWh", ...days.map(d => `${d.day},${d.kwh}`)].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url; a.download = "energy-consumption.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 12, padding: 16,
      fontFamily: "'DM Sans','Segoe UI',sans-serif",
    }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between",
        alignItems: "center", marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>
            Daily Energy Consumption — Last 7 Days
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 3 }}>
            Baseline: {baseline.toLocaleString()} kWh/day
          </div>
        </div>
        <button onClick={handleExport} style={{
          padding: "5px 14px", borderRadius: 20, fontSize: 12, cursor: "pointer",
          border: "1px solid rgba(255,255,255,0.12)", fontFamily: "inherit",
          background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.6)",
          transition: "all 0.2s",
        }}
          onMouseEnter={e => { e.target.style.background = "rgba(34,211,238,0.1)"; e.target.style.color = "#22d3ee"; e.target.style.borderColor = "rgba(34,211,238,0.3)"; }}
          onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,0.05)"; e.target.style.color = "rgba(255,255,255,0.6)"; e.target.style.borderColor = "rgba(255,255,255,0.12)"; }}
        >
          ↓ Export CSV
        </button>
      </div>

      {/* Chart — fully responsive via ResponsiveContainer */}
      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={days}
          margin={{ top: 8, right: 8, left: -8, bottom: 0 }}
          barCategoryGap="28%"
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />

          <XAxis
            dataKey="day"
            tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 12, fontWeight: 500 }}
            tickLine={false}
            axisLine={false}
          />

          <YAxis
            domain={[1500, 2050]}
            tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            width={52}
            tickFormatter={v => `${(v / 1000).toFixed(1)}k`}
          />

          <Tooltip content={<EnergyTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />

          {/* Baseline reference line */}
          <ReferenceLine
            y={baseline}
            stroke="rgba(251,191,36,0.45)"
            strokeDasharray="5 5"
            label={{
              value: "Baseline",
              fill: "rgba(251,191,36,0.6)",
              fontSize: 10,
              position: "insideTopRight",
            }}
          />

          <Bar dataKey="kwh" radius={[6, 6, 0, 0]} maxBarSize={52} name="Energy">
            {days.map((d, i) => (
              <Cell
                key={i}
                fill={d.kwh < baseline ? "#22d3ee" : "#f87171"}
                style={{
                  filter: d.kwh < baseline
                    ? "drop-shadow(0 0 6px rgba(34,211,238,0.5))"
                    : "drop-shadow(0 0 6px rgba(248,113,113,0.5))",
                }}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div style={{ display: "flex", gap: 16, marginTop: 10, marginBottom: 14 }}>
        {[["#22d3ee","Below baseline"],["#f87171","Above baseline"],["rgba(251,191,36,0.5)","Baseline"]].map(([col, lbl]) => (
          <div key={lbl} style={{ display: "flex", alignItems: "center", gap: 6,
            fontSize: 11, color: "rgba(255,255,255,0.4)" }}>
            <div style={{ width: 16, height: 3, background: col, borderRadius: 2 }}/>
            {lbl}
          </div>
        ))}
      </div>

      {/* Summary banner */}
      <div style={{
        background: onTarget ? "rgba(34,211,238,0.06)" : "rgba(248,113,113,0.06)",
        border: `1px solid ${onTarget ? "rgba(34,211,238,0.2)" : "rgba(248,113,113,0.2)"}`,
        borderRadius: 10, padding: "12px 14px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 18 }}>{onTarget ? "✅" : "⚠️"}</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600,
              color: onTarget ? "#22d3ee" : "#f87171" }}>
              Energy Efficiency: {onTarget ? "On Target" : "Above Target"}
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>
              Avg {avg.toLocaleString()} kWh/day · {Math.abs(pctBelow)}%{" "}
              {onTarget ? "below" : "above"} baseline of {baseline.toLocaleString()} kWh/day
            </div>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 18, fontWeight: 700,
            color: onTarget ? "#34d399" : "#f87171",
            fontFamily: "'DM Mono',monospace" }}>
            {onTarget ? "+" : "-"}₹{rupeesSaved.toLocaleString()}
          </div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}>
            {onTarget ? "savings" : "extra cost"} this week
          </div>
        </div>
      </div>

    </div>
  );
}