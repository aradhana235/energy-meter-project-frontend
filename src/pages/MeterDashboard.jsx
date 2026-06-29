// import { useEffect, useState } from "react";

// export default function MeterDashboard({ meter }) {
//      const [data, setData] = useState(null);
//      useEffect(() => {
//   fetch(`http://localhost:8080/api/devices/${meter.id}/latest`)
//     .then((res) => res.json())
//     .then(setData)
//     .catch(console.error);
// }, [meter.id]);
  
// if (!data) {
//   return <div>Loading meter data...</div>;
// }return (
//   <div>
//     <h2>{meter.name}</h2>
//  <h2>{meter.id}</h2>
//     <div
//       style={{
//         display: "grid",
//         gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
//         gap: 16,
//         marginTop: 20,
//       }}
//     >
//       <Card title="Voltage R" value={data.voltage_R} unit="V" />
//       <Card title="Voltage Y" value={data.voltage_Y} unit="V" />
//       <Card title="Voltage B" value={data.voltage_B} unit="V" />
//  <Card title="latitude" value={data.latitude} unit="Latitude" />
//   <Card title="longitude" value={data.longitude} unit="Longitute" />
//       <Card title="Current" value={data.current} unit="A" />
//       <Card title="Frequency" value={data.frequency} unit="Hz" />

//       <Card
//         title="Status"
//         value={data.trap_status}
//         unit=""
//       />
//     </div>
//   </div>
// );
// }
// function Card({ title, value, unit }) {
//   return (
//     <div
//       style={{
//         background: "#0f172a",
//         borderRadius: 12,
//         padding: 20,
//         border: "1px solid rgba(255,255,255,0.08)",
//       }}
//     >
//       <div
//         style={{
//           color: "#94a3b8",
//           fontSize: 12,
//           marginBottom: 8,
//         }}
//       >
//         {title}
//       </div>

//       <div
//         style={{
//           fontSize: 28,
//           fontWeight: 700,
//           color: "#22d3ee",
//         }}
//       >
//         {value} {unit}
//       </div>
//     </div>
//   );
// // }
// import { useEffect, useState } from "react";

// export default function MeterDashboard({ meter }) {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     fetch(`http://localhost:8080/api/devices/${meter.id}/latest`)
//       .then((res) => res.json())
//       .then(setData)
//       .catch(console.error);
//   }, [meter.id]);

//   if (!data) {
//     return <div>Loading meter data...</div>;
//   }

//   return (
//     <div>
//       {/* Header */}
//       <div
//         style={{
//           marginBottom: 24,
//         }}
//       >
//         <h1
//           style={{
//             margin: 0,
//             color: "white",
//           }}
//         >
//           ⚡ {meter.name}
//         </h1>

//         <p
//           style={{
//             color: "#94a3b8",
//             marginTop: 8,
//           }}
//         >
//           Real-time Energy Meter Monitoring
//         </p>
//       </div>

//       {/* Top Summary Row */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
//           gap: 16,
//           marginBottom: 20,
//         }}
//       >
//         <Card
//           title="Status"
//           value={data.trap_status || "NORMAL"}
//           unit=""
//         />

//         <Card
//           title="Current"
//           value={data.current}
//           unit="A"
//         />

//         <Card
//           title="Frequency"
//           value={data.frequency}
//           unit="Hz"
//         />
//       </div>

//       {/* Main Metrics */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
//           gap: 16,
//         }}
//       >
//         <Card
//           title="Voltage R"
//           value={data.voltage_R}
//           unit="V"
//         />

//         <Card
//           title="Voltage Y"
//           value={data.voltage_Y}
//           unit="V"
//         />

//         <Card
//           title="Voltage B"
//           value={data.voltage_B}
//           unit="V"
//         />

//         <Card
//           title="Latitude"
//           value={data.latitude}
//           unit=""
//         />

//         <Card
//           title="Longitude"
//           value={data.longitude}
//           unit=""
//         />
//       </div>
//     </div>
//   );
// }

// function Card({ title, value, unit }) {
//   return (
//     <div
//       style={{
//         background:
//           "linear-gradient(135deg,#0f172a,#111827)",
//         borderRadius: 16,
//         boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
//         padding: 20,
//         border: "1px solid rgba(255,255,255,0.08)",
//       }}
//     >
//       <div
//         style={{
//           color: "#94a3b8",
//           fontSize: 12,
//           marginBottom: 8,
//           textTransform: "uppercase",
//           letterSpacing: 0.5,
//         }}
//       >
//         {title}
//       </div>

//       <div
//         style={{
//           fontSize: 28,
//           fontWeight: 700,
//           color: "#22d3ee",
//         }}
//       >
//         {value ?? "--"} {unit}
//       </div>
//     </div>
//   );
// }

// import { useEffect, useState } from "react";

// export default function MeterDashboard({ meter }) {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     fetch(`http://localhost:8080/api/devices/${meter.id}/latest`)
//       .then((res) => res.json())
//       .then(setData)
//       .catch(console.error);
//   }, [meter.id]);

//   if (!data) {
//     return (
//       <div style={{ color: "white", padding: 20 }}>
//         Loading meter data...
//       </div>
//     );
//   }

//   return (
//     <div style={styles.container}>
      
//       {/* HEADER */}
//       <div style={styles.header}>
//         <div>
//           <h2 style={styles.title}>⚡ {meter.name}</h2>
//           <p style={styles.subtitle}>Real-Time Energy Monitoring</p>
//         </div>

//         <div style={styles.status}>● ONLINE</div>
//       </div>

//       {/* GRID SECTIONS */}
//       <Section title="Voltage">
//         <Card title="R Phase" value={data.voltage_R} unit="V" />
//         <Card title="Y Phase" value={data.voltage_Y} unit="V" />
//         <Card title="B Phase" value={data.voltage_B} unit="V" />
//       </Section>

//       <Section title="Electrical Parameters">
//         <Card title="Current" value={data.current} unit="A" />
//         <Card title="Frequency" value={data.frequency} unit="Hz" />
//         <Card title="Status" value={data.trap_status} unit="" />
//       </Section>

//       <Section title="Location">
//         <Card title="Latitude" value={data.latitude} unit="" />
//         <Card title="Longitude" value={data.longitude} unit="" />
//       </Section>

//     </div>
//   );
// }

// /* ---------- SECTION COMPONENT ---------- */
// function Section({ title, children }) {
//   return (
//     <div style={{ marginTop: 20 }}>
//       <h3 style={styles.sectionTitle}>{title}</h3>
//       <div style={styles.grid}>{children}</div>
//     </div>
//   );
// }

// /* ---------- CARD ---------- */
// function Card({ title, value, unit }) {
//   return (
//     <div style={styles.card}>
//       <div style={styles.cardTitle}>{title}</div>
//       <div style={styles.cardValue}>
//         {value ?? "--"} {unit}
//       </div>
//     </div>
//   );
// }

// /* ---------- STYLES ---------- */
// const styles = {
//   container: {
//     background: "linear-gradient(135deg,#0b1625,#111827)",
//     borderRadius: 20,
//     padding: 24,
//     color: "white",
//   },

//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 20,
//   },

//   title: {
//     margin: 0,
//   },

//   subtitle: {
//     color: "#94a3b8",
//     marginTop: 6,
//   },

//   status: {
//     color: "#22c55e",
//     fontWeight: 700,
//   },

//   sectionTitle: {
//     marginBottom: 10,
//     fontSize: 16,
//     color: "#e2e8f0",
//   },

//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
//     gap: 16,
//   },

//   card: {
//     background: "linear-gradient(135deg,#0f172a,#111827)",
//     borderRadius: 14,
//     padding: 16,
//     border: "1px solid rgba(255,255,255,0.08)",
//   },

//   cardTitle: {
//     fontSize: 12,
//     color: "#94a3b8",
//     marginBottom: 6,
//   },

//   cardValue: {
//     fontSize: 22,
//     fontWeight: 700,
//     color: "#22d3ee",
//   },
// // };

// import { useEffect, useState } from "react";
// import {
//   LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
//   PieChart, Pie, Cell, BarChart, Bar
// } from "recharts";

// export default function MeterDashboard({ meter }) {
//   const [data, setData] = useState(null);
//   const [history, setHistory] = useState([]);

//   useEffect(() => {
//     const fetchData = () => {
//       fetch(`http://localhost:8080/api/devices/${meter.id}/latest`)
//         .then((res) => res.json())
//         .then((res) => {
//           setData(res);

//           // fake history (replace with backend history API later)
//           setHistory((prev) => [
//             ...prev.slice(-9),
//             {
//               time: new Date().toLocaleTimeString(),
//               voltage: res.voltage_R,
//               current: res.current,
//             },
//           ]);
//         });
//     };

//     fetchData();
//     const interval = setInterval(fetchData, 3000); // LIVE UPDATE

//     return () => clearInterval(interval);
//   }, [meter.id]);

//   if (!data) return <div style={{ color: "white" }}>Loading...</div>;

//   const pieData = [
//     { name: "Voltage R", value: data.voltage_R },
//     { name: "Voltage Y", value: data.voltage_Y },
//     { name: "Voltage B", value: data.voltage_B },
//   ];

//   const COLORS = ["#22d3ee", "#22c55e", "#f97316"];

//   return (
//     <div style={styles.container}>

//       {/* HEADER */}
//       <div style={styles.header}>
//         <div>
//           <h2 style={styles.title}>⚡ {meter.name}</h2>
//           <p style={styles.subtitle}>Real-Time Industrial Energy Dashboard</p>
//         </div>

//         <div style={styles.status}>
//           <span className="blink">●</span> ONLINE
//         </div>
//       </div>

//       {/* LIVE LINE CHART */}
//       <Section title="Live Voltage Trend">
//         <ChartBox>
//           <ResponsiveContainer width="100%" height={250}>
//             <LineChart data={history}>
//               <XAxis dataKey="time" />
//               <YAxis />
//               <Tooltip />
//               <Line type="monotone" dataKey="voltage" stroke="#22d3ee" />
//             </LineChart>
//           </ResponsiveContainer>
//         </ChartBox>
//       </Section>

//       {/* PIE CHART */}
//       <Section title="Voltage Distribution">
//         <ChartBox>
//           <ResponsiveContainer width="100%" height={250}>
//             <PieChart>
//               <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={90}>
//                 {pieData.map((_, i) => (
//                   <Cell key={i} fill={COLORS[i]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//         </ChartBox>
//       </Section>

//       {/* BAR CHART */}
//       <Section title="Current Comparison">
//         <ChartBox>
//           <ResponsiveContainer width="100%" height={250}>
//             <BarChart data={pieData}>
//               <XAxis dataKey="name" />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="value" fill="#22c55e" />
//             </BarChart>
//           </ResponsiveContainer>
//         </ChartBox>
//       </Section>

//       {/* SIMPLE STATS */}
//       <Section title="Live Stats">
//         <div style={styles.grid}>
//           <Card title="Current" value={data.current} unit="A" />
//           <Card title="Frequency" value={data.frequency} unit="Hz" />
//           <Card title="Status" value={data.trap_status} unit="" />
//           <Card title="Latitude" value={data.latitude} unit="" />
//         </div>
//       </Section>

//     </div>
//   );
// }

// /* ---------- SECTION ---------- */
// function Section({ title, children }) {
//   return (
//     <div style={{ marginTop: 20 }}>
//       <h3 style={styles.sectionTitle}>{title}</h3>
//       {children}
//     </div>
//   );
// }

// /* ---------- CHART BOX ---------- */
// function ChartBox({ children }) {
//   return <div style={styles.chartBox}>{children}</div>;
// }

// /* ---------- CARD ---------- */
// function Card({ title, value, unit }) {
//   return (
//     <div style={styles.card}>
//       <div style={styles.cardTitle}>{title}</div>
//       <div style={styles.cardValue}>
//         {value ?? "--"} {unit}
//       </div>
//     </div>
//   );
// }

// /* ---------- STYLES ---------- */
// const styles = {
//   container: {
//     background: "linear-gradient(135deg,#0b1625,#111827)",
//     padding: 24,
//     borderRadius: 20,
//     color: "white",
//   },

//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     marginBottom: 20,
//   },

//   title: { margin: 0 },
//   subtitle: { color: "#94a3b8" },

//   status: {
//     color: "#22c55e",
//     fontWeight: 700,
//     animation: "blink 1s infinite",
//   },

//   sectionTitle: {
//     marginBottom: 10,
//     color: "#e2e8f0",
//   },

//   chartBox: {
//     background: "rgba(255,255,255,0.03)",
//     padding: 16,
//     borderRadius: 16,
//     border: "1px solid rgba(255,255,255,0.08)",
//   },

//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
//     gap: 16,
//   },

//   card: {
//     background: "#0f172a",
//     padding: 16,
//     borderRadius: 14,
//     border: "1px solid rgba(255,255,255,0.08)",
//   },

//   cardTitle: {
//     fontSize: 12,
//     color: "#94a3b8",
//   },

//   cardValue: {
//     fontSize: 20,
//     color: "#22d3ee",
//     fontWeight: 700,
//   },
// };


// import { useEffect, useState, useMemo } from "react";
// import MetricCard from "../components/cards/MetricCard";

// export default function MeterDashboard({ meter }) {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     const fetchData = () => {
//       fetch(`http://localhost:8080/api/devices/${meter.id}/latest`)
//         .then((res) => res.json())
//         .then(setData)
//         .catch(console.error);
//     };

//     fetchData();
//     const id = setInterval(fetchData, 3000);
//     return () => clearInterval(id);
//   }, [meter.id]);

//   if (!data) return <div style={{ color: "#fff" }}>Loading...</div>;

//   // KPI FORMAT (same as Overview page)
//   const kpis = [
//     {
//       label: "Voltage R",
//       value: data.voltage_R,
//       unit: "V",
//       color: "#22d3ee",
//       sub: "Phase R"
//     },
//     {
//       label: "Voltage Y",
//       value: data.voltage_Y,
//       unit: "V",
//       color: "#818cf8",
//       sub: "Phase Y"
//     },
//     {
//       label: "Voltage B",
//       value: data.voltage_B,
//       unit: "V",
//       color: "#34d399",
//       sub: "Phase B"
//     },
//     {
//       label: "Current",
//       value: data.current,
//       unit: "A",
//       color: "#fbbf24",
//       sub: "Live Load"
//     },
//   ];

//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

//       {/* HEADER (same feel as Overview) */}
//       <div style={styles.header}>
//         <div>
//           <div style={styles.title}>⚡ {meter.name}</div>
//           <div style={styles.sub}>Real-Time Meter Analytics</div>
//         </div>

//         <div style={styles.status}>● LIVE</div>
//       </div>

//       {/* KPI ROW (same signature as Overview) */}
//       <div style={styles.kpiGrid}>
//         {kpis.map((k) => (
//           <MetricCard key={k.label} {...k} />
//         ))}
//       </div>

//       {/* PHASE SUMMARY (like StatusCard in Overview) */}
//       <div style={styles.grid2}>
//         <MetricCard
//           label="Frequency"
//           value={data.frequency}
//           unit="Hz"
//           color="#a78bfa"
//           sub="Grid Stable"
//         />

//         <MetricCard
//           label="Status"
//           value={data.trap_status}
//           unit=""
//           color={data.trap_status === "NORMAL" ? "#22c55e" : "#ef4444"}
//           sub="Device State"
//         />
//       </div>

//       {/* CHART PLACEHOLDER STYLE (match overview vibe) */}
//       <div style={styles.chartBox}>
//         📊 Voltage / Current Trend Chart (reuse your VoltageChart here)
//       </div>

//       {/* LOCATION / EXTRA INFO */}
//       <div style={styles.grid2}>
//         <MetricCard label="Latitude" value={data.latitude} unit="" color="#38bdf8" />
//         <MetricCard label="Longitude" value={data.longitude} unit="" color="#38bdf8" />
//       </div>

//     </div>
//   );
// }

// /* ---------------- STYLES ---------------- */
// const styles = {
//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     padding: "12px 0",
//   },

//   title: {
//     fontSize: 18,
//     fontWeight: 700,
//     color: "#fff",
//   },

//   sub: {
//     fontSize: 12,
//     color: "#94a3b8",
//   },

//   status: {
//     color: "#22c55e",
//     fontWeight: 700,
//   },

//   kpiGrid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(4,1fr)",
//     gap: 12,
//   },

//   grid2: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr",
//     gap: 12,
//   },

//   chartBox: {
//     background: "rgba(255,255,255,0.03)",
//     border: "1px solid rgba(255,255,255,0.07)",
//     borderRadius: 12,
//     padding: 20,
//     color: "#94a3b8",
//   },
// };





// import { useEffect, useState } from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
// } from "recharts";

// import MetricCard from "../components/cards/MetricCard";

// export default function MeterDashboard({ meter }) {
//   const [data, setData] = useState(null);
//   const [history, setHistory] = useState([]);

//   useEffect(() => {
//     const fetchData = () => {
//       fetch(`http://localhost:8080/api/devices/${meter.id}/latest`)
//         .then((res) => res.json())
//         .then((res) => {
//           setData(res);

//           // live history (replace with backend later)
//           // setHistory((prev) => [
//           //   ...prev.slice(-15),
//           //   {
//           //     time: new Date().toLocaleTimeString(),
//           //     voltage: res.voltage_R,
//           //     current: res.current,
//           //   },
//           // ]);
//           setHistory((prev) => [
//   ...prev.slice(-20),
//   {
//     time: new Date().toLocaleTimeString(),

//     vr: Number(res.voltage_R),
//     vy: Number(res.voltage_Y),
//     vb: Number(res.voltage_B),

//     current: Number(res.current),
//   },
// ]);
//         });
//     };

//     fetchData();
//     const id = setInterval(fetchData, 3000);
//     return () => clearInterval(id);
//   }, [meter.id]);

//   if (!data) return <div style={{ color: "#fff" }}>Loading...</div>;

//   /* ---------- KPI (same pattern as Overview) ---------- */
//   const kpis = [
//     { label: "Voltage R", value: data.voltage_R, unit: "V", color: "#22d3ee" },
//     { label: "Voltage Y", value: data.voltage_Y, unit: "V", color: "#818cf8" },
//     { label: "Voltage B", value: data.voltage_B, unit: "V", color: "#34d399" },
//     { label: "Current", value: data.current, unit: "A", color: "#fbbf24" },
//   ];

//   // const pieData = [
//   //   { name: "R Phase", value: data.voltage_R },
//   //   { name: "Y Phase", value: data.voltage_Y },
//   //   { name: "B Phase", value: data.voltage_B },
//   // ];
//   const phaseData = [
//   {
//     name: "R",
//     value: Number(data.voltage_R || 0),
//   },
//   {
//     name: "Y",
//     value: Number(data.voltage_Y || 0),
//   },
//   {
//     name: "B",
//     value: Number(data.voltage_B || 0),
//   },
// ];

//   const COLORS = ["#22d3ee", "#818cf8", "#34d399"];

//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

//       {/* HEADER (same signature as Overview) */}
//       {/* <div style={styles.header}>
//         <div>
//           <h2 style={styles.title}>⚡ {meter.name}</h2>
//           <p style={styles.sub}>Real-Time Meter Analytics</p>
//         </div>

//         <div style={styles.live}>
//           ● LIVE
//         </div>
//       </div> */}
//       <div
//   style={{
//     background: "rgba(255,255,255,0.03)",
//     border: "1px solid rgba(255,255,255,0.07)",
//     borderRadius: 14,
//     padding: 20,
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//   }}
// >
//   <div>
//     <h2
//       style={{
//         color: "#fff",
//         margin: 0,
//       }}
//     >
//       ⚡ {meter.name}
//     </h2>

//     <div
//       style={{
//         color: "#94a3b8",
//         marginTop: 6,
//       }}
//     >
//       Real-Time Energy Monitoring
//     </div>
//   </div>

//   <div
//     style={{
//       background: "rgba(34,197,94,0.15)",
//       color: "#22c55e",
//       padding: "8px 14px",
//       borderRadius: 30,
//       fontWeight: 600,
//     }}
//   >
//     ● ONLINE
//   </div>
// </div>

//       {/* KPI ROW (same as Overview) */}
//       <div style={styles.kpiGrid}>
//         {kpis.map((k) => (
//           <MetricCard key={k.label} {...k} />
//         ))}
//       </div>

//      {/* Voltage Trend */}
//      <div style={styles.card}>
//   <div style={styles.cardTitle}>
//     Voltage Trend
//   </div>

//   <ResponsiveContainer width="100%" height={300}>
//     <LineChart data={history}>
//       <XAxis dataKey="time" />
//       <YAxis />
//       <Tooltip />

//       <Line
//         type="monotone"
//         dataKey="vr"
//         stroke="#22d3ee"
//         strokeWidth={2}
//         dot={false}
//         name="R Phase"
//       />

//       <Line
//         type="monotone"
//         dataKey="vy"
//         stroke="#818cf8"
//         strokeWidth={2}
//         dot={false}
//         name="Y Phase"
//       />

//       <Line
//         type="monotone"
//         dataKey="vb"
//         stroke="#34d399"
//         strokeWidth={2}
//         dot={false}
//         name="B Phase"
//       />
//     </LineChart>
//   </ResponsiveContainer>
// </div>

//         {/* PIE CHART
//         <div style={styles.card}>
//           <div style={styles.cardTitle}>Phase Distribution</div>

//           <ResponsiveContainer width="100%" height={220}>
//             <PieChart>
//               <Pie data={pieData} dataKey="value" outerRadius={80}>
//                 {pieData.map((_, i) => (
//                   <Cell key={i} fill={COLORS[i]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//         </div> */}

//       {/* </div> */}

//      <div
// style={{
//   display: "grid",
//   gridTemplateColumns: "repeat(auto-fit,minmax(400px,1fr))",
//   gap: 12,
// }}
// >
//   <div style={styles.card}>
//     <div style={styles.cardTitle}>
//       Current Trend
//     </div>

//     <ResponsiveContainer width="100%" height={250}>
//       <LineChart data={history}>
//         <XAxis dataKey="time" />
//         <YAxis />
//         <Tooltip />

//         <Line
//           type="monotone"
//           dataKey="current"
//           stroke="#fbbf24"
//           strokeWidth={2}
//           dot={false}
//         />
//       </LineChart>
//     </ResponsiveContainer>
//   </div>

//   <div style={styles.card}>
//     <div style={styles.cardTitle}>
//       Phase Comparison
//     </div>

//     <ResponsiveContainer width="100%" height={250}>
//       <BarChart data={phaseData}>
//         <XAxis dataKey="name" />
//         <YAxis />
//         <Tooltip />
//         <Bar
//           dataKey="value"
//           fill="#818cf8"
//           radius={[6, 6, 0, 0]}
//         />
//       </BarChart>
//     </ResponsiveContainer>
//   </div>
// </div>
//  </div>
//   );
// }

// /* ---------------- STYLE SYSTEM (MATCH OVERVIEW) ---------------- */
// const styles = {
//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },

//   title: {
//     color: "#fff",
//     margin: 0,
//   },

//   sub: {
//     color: "#94a3b8",
//     fontSize: 12,
//   },

//   live: {
//     color: "#22c55e",
//     fontWeight: 700,
//   },

//   // kpiGrid: {
//   //   display: "grid",
//   //   gridTemplateColumns: "repeat(4,1fr)",
//   //   gap: 12,
//   // },
//   kpiGrid: {
//   display: "grid",
//   gridTemplateColumns:
//     "repeat(auto-fit,minmax(220px,1fr))",
//   gap: 12,
// },

//   grid2: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr",
//     gap: 12,
//   },

//   card: {
//     background: "rgba(255,255,255,0.03)",
//     border: "1px solid rgba(255,255,255,0.07)",
//     borderRadius: 12,
//     padding: 16,
//   },

//   cardTitle: {
//     color: "#e2e8f0",
//     fontSize: 13,
//     marginBottom: 10,
//   },
// };



import { useEffect, useState, useRef } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell,
  CartesianGrid, ReferenceLine,
} from "recharts";
import MetricCard from "../components/cards/MetricCard";

// ─── Custom Tooltip for charts ───────────────────────────────────────────────
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "linear-gradient(135deg,#0d1b2a,#0f2640)",
      border: "1px solid rgba(34,211,238,0.2)",
      borderRadius: 8, padding: "10px 14px",
      fontFamily: "'DM Sans',sans-serif",
      boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
    }}>
      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginBottom: 6 }}>{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} style={{
          display: "flex", justifyContent: "space-between", gap: 16,
          fontSize: 12, marginBottom: 3,
        }}>
          <span style={{ color: p.color }}>{p.name}</span>
          <span style={{ color: "#fff", fontFamily: "'DM Mono',monospace", fontWeight: 600 }}>
            {Number(p.value).toFixed(2)} {p.unit || ""}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Mini sparkline bar at bottom of KPI card ────────────────────────────────
function MiniSparkline({ history, dataKey, color }) {
  if (!history?.length) return null;
  const vals = history.map(h => h[dataKey]).filter(v => v != null);
  if (!vals.length) return null;
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const range = max - min || 1;
  const W = 120, H = 28;
  const pts = vals.map((v, i) =>
    `${(i / (vals.length - 1)) * W},${H - ((v - min) / range) * H}`
  ).join(" ");

  return (
    <svg width={W} height={H} style={{ display: "block", opacity: 0.7 }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth={1.5} strokeLinejoin="round"/>
    </svg>
  );
}

// ─── Phase health indicator bar ───────────────────────────────────────────────
function PhaseHealthBar({ label, value, nominal = 415, color }) {
  const deviation = Math.abs(((value - nominal) / nominal) * 100);
  const health = Math.max(0, 100 - deviation * 10);
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>
          Phase {label}
        </span>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 13, color, fontFamily: "'DM Mono',monospace", fontWeight: 700 }}>
            {Number(value).toFixed(1)} V
          </span>
          <span style={{
            fontSize: 9, padding: "1px 6px", borderRadius: 10,
            background: deviation < 2 ? "rgba(34,211,238,0.15)" : deviation < 5 ? "rgba(251,191,36,0.15)" : "rgba(239,68,68,0.15)",
            color: deviation < 2 ? "#22d3ee" : deviation < 5 ? "#fbbf24" : "#ef4444",
          }}>
            {deviation < 2 ? "✓ OK" : deviation < 5 ? "⚠ WARN" : "✗ FAULT"}
          </span>
        </div>
      </div>
      <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 4, height: 5, overflow: "hidden" }}>
        <div style={{
          width: `${health}%`, height: "100%", borderRadius: 4,
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          boxShadow: `0 0 6px ${color}66`,
          transition: "width 0.5s ease",
        }}/>
      </div>
    </div>
  );
}

// ─── Stat row inside a card ───────────────────────────────────────────────────
function StatRow({ label, value, color = "#e2e8f0" }) {
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.05)",
    }}>
      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>{label}</span>
      <span style={{ fontSize: 13, color, fontFamily: "'DM Mono',monospace", fontWeight: 600 }}>{value}</span>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function MeterDashboard({ meter }) {
  const [data,    setData]    = useState(null);
  const [history, setHistory] = useState([]);
  const [error,   setError]   = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    const fetchData = () => {
      fetch(`http://localhost:8080/api/devices/${meter.id}/latest`)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((res) => {
          setData(res);
          setError(null);
          setLastUpdated(new Date());
          setHistory((prev) => [
            ...prev.slice(-30),
            {
              time: new Date().toLocaleTimeString("en-IN", { hour12: false }),
              vr:      Number(res.voltage_R   || 0),
              vy:      Number(res.voltage_Y   || 0),
              vb:      Number(res.voltage_B   || 0),
              current: Number(res.current     || 0),
              power:   Number(res.active_power || res.power || 0),
              pf:      Number(res.power_factor || res.pf   || 0),
            },
          ]);
        })
        .catch((err) => setError(err.message));
    };

    fetchData();
    const id = setInterval(fetchData, 5000);
    return () => clearInterval(id);
  }, [meter.id]);

  // ── Loading ──
  if (!data && !error) return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      height: 200, gap: 12, color: "rgba(255,255,255,0.4)",
      fontFamily: "'DM Sans',sans-serif",
    }}>
      <div style={{
        width: 20, height: 20, border: "2px solid rgba(34,211,238,0.3)",
        borderTop: "2px solid #22d3ee", borderRadius: "50%",
        animation: "spin 1s linear infinite",
      }}/>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      Loading meter data…
    </div>
  );

  // ── Error ──
  if (error) return (
    <div style={{
      background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.3)",
      borderRadius: 12, padding: 20, color: "#ff6b6b",
      fontFamily: "'DM Sans',sans-serif", fontSize: 13,
    }}>
      ⚠ Failed to fetch meter data: {error}
    </div>
  );

  // ── Derived values ──
  const vAvg = ((+data.voltage_R + +data.voltage_Y + +data.voltage_B) / 3).toFixed(1);
  const vImbalance = (
    (Math.max(+data.voltage_R, +data.voltage_Y, +data.voltage_B) -
     Math.min(+data.voltage_R, +data.voltage_Y, +data.voltage_B)) /
    ((+data.voltage_R + +data.voltage_Y + +data.voltage_B) / 3) * 100
  ).toFixed(2);
  const pf   = data.power_factor || data.pf   || "—";
  const freq = data.frequency    || data.freq  || "—";
  const kw   = data.active_power || data.power || "—";

  const kpis = [
    { label: "Voltage R", value: Number(data.voltage_R).toFixed(1), unit: "V", color: "#ff6b6b",
      sub: `${Math.abs(((+data.voltage_R - 415) / 415) * 100).toFixed(2)}% deviation` },
    { label: "Voltage Y", value: Number(data.voltage_Y).toFixed(1), unit: "V", color: "#fbbf24",
      sub: `${Math.abs(((+data.voltage_Y - 415) / 415) * 100).toFixed(2)}% deviation` },
    { label: "Voltage B", value: Number(data.voltage_B).toFixed(1), unit: "V", color: "#60a5fa",
      sub: `${Math.abs(((+data.voltage_B - 415) / 415) * 100).toFixed(2)}% deviation` },
    { label: "Current",   value: Number(data.current).toFixed(1),   unit: "A", color: "#fbbf24",
      sub: kw !== "—" ? `≈ ${kw} kW` : "Active load" },
  ];

  const phaseBarData = [
    { name: "R", value: Number(data.voltage_R || 0) },
    { name: "Y", value: Number(data.voltage_Y || 0) },
    { name: "B", value: Number(data.voltage_B || 0) },
  ];
  const phaseColors = ["#ff6b6b", "#fbbf24", "#60a5fa"];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16,
      fontFamily: "'DM Sans','Segoe UI',sans-serif" }}>

      {/* ── Header ── */}
      <div style={{
        background: "linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))",
        border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14,
        padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: "linear-gradient(135deg,#0891b2,#0e7490)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, boxShadow: "0 0 14px rgba(8,145,178,0.5)",
            }}>⚡</div>
            <div>
              <h2 style={{ color: "#fff", margin: 0, fontSize: 17, fontWeight: 700 }}>{meter.name}</h2>
              <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 2 }}>Real-Time Energy Monitoring</div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {lastUpdated && (
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)",
              fontFamily: "'DM Mono',monospace" }}>
              Updated {lastUpdated.toLocaleTimeString("en-IN", { hour12: false })}
            </div>
          )}
          <div style={{
            display: "flex", alignItems: "center", gap: 6,
            background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.25)",
            color: "#22c55e", padding: "6px 14px", borderRadius: 30, fontWeight: 600, fontSize: 12,
          }}>
            <div style={{
              width: 7, height: 7, borderRadius: "50%", background: "#22c55e",
              boxShadow: "0 0 8px #22c55e", animation: "pulse 1.5s infinite",
            }}/>
            ONLINE
          </div>
        </div>
      </div>

      {/* ── KPI Row ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12 }}>
        {kpis.map((k) => (
          <MetricCard key={k.label} {...k} />
        ))}
      </div>

      {/* ── Phase Health + Quick Stats row ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>

        {/* Phase Health */}
        <div style={card}>
          <div style={cardTitle}>Phase Voltage Health</div>
          <PhaseHealthBar label="R" value={data.voltage_R} color="#ff6b6b" />
          <PhaseHealthBar label="Y" value={data.voltage_Y} color="#fbbf24" />
          <PhaseHealthBar label="B" value={data.voltage_B} color="#60a5fa" />
          <div style={{ marginTop: 12, padding: "8px 10px",
            background: "rgba(34,211,238,0.06)", border: "1px solid rgba(34,211,238,0.15)",
            borderRadius: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Avg Voltage</span>
              <span style={{ fontSize: 12, color: "#22d3ee", fontFamily: "'DM Mono',monospace", fontWeight: 700 }}>
                {vAvg} V
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Imbalance</span>
              <span style={{ fontSize: 12,
                color: +vImbalance < 2 ? "#22d3ee" : +vImbalance < 5 ? "#fbbf24" : "#ef4444",
                fontFamily: "'DM Mono',monospace", fontWeight: 700 }}>
                {vImbalance}%
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div style={card}>
          <div style={cardTitle}>Electrical Parameters</div>
          <StatRow label="Current (Avg)"   value={`${Number(data.current).toFixed(2)} A`} color="#fbbf24"/>
          <StatRow label="Active Power"    value={kw !== "—" ? `${kw} kW` : "—"}         color="#22d3ee"/>
          <StatRow label="Power Factor"    value={pf !== "—" ? Number(pf).toFixed(3) : "—"} color="#34d399"/>
          <StatRow label="Frequency"       value={freq !== "—" ? `${Number(freq).toFixed(2)} Hz` : "—"} color="#818cf8"/>
          <StatRow label="Avg Voltage"     value={`${vAvg} V`}      color="#e2e8f0"/>
          <StatRow label="V Imbalance"     value={`${vImbalance}%`}
            color={+vImbalance < 2 ? "#22d3ee" : +vImbalance < 5 ? "#fbbf24" : "#ef4444"}/>
        </div>
      </div>

      {/* ── Voltage Trend ── */}
      <div style={card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={cardTitle}>Voltage Trend — Live</div>
          <div style={{ display: "flex", gap: 14 }}>
            {[["Phase R","#ff6b6b"],["Phase Y","#fbbf24"],["Phase B","#60a5fa"]].map(([lbl, col]) => (
              <div key={lbl} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11,
                color: "rgba(255,255,255,0.5)" }}>
                <div style={{ width: 18, height: 2, background: col, borderRadius: 1,
                  boxShadow: `0 0 5px ${col}` }}/>
                {lbl}
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={history} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false}/>
            <XAxis dataKey="time" tick={{ fill:"rgba(255,255,255,0.3)", fontSize:10 }}
              tickLine={false} axisLine={false}/>
            <YAxis domain={["auto","auto"]} tick={{ fill:"rgba(255,255,255,0.3)", fontSize:10 }}
              tickLine={false} axisLine={false} width={40}/>
            <Tooltip content={<ChartTooltip />}/>
            <ReferenceLine y={415} stroke="rgba(34,211,238,0.2)" strokeDasharray="4 4" label={{
              value:"415V", fill:"rgba(34,211,238,0.4)", fontSize:9, position:"right" }}/>
            <Line type="monotone" dataKey="vr" stroke="#ff6b6b" strokeWidth={2}
              dot={false} name="Phase R" unit="V"/>
            <Line type="monotone" dataKey="vy" stroke="#fbbf24" strokeWidth={2}
              dot={false} name="Phase Y" unit="V"/>
            <Line type="monotone" dataKey="vb" stroke="#60a5fa" strokeWidth={2}
              dot={false} name="Phase B" unit="V"/>
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ── Current + Phase bar ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>

        {/* Current trend */}
        <div style={card}>
          <div style={cardTitle}>Current — Live Trend</div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={history} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false}/>
              <XAxis dataKey="time" tick={{ fill:"rgba(255,255,255,0.3)", fontSize:10 }}
                tickLine={false} axisLine={false}/>
              <YAxis domain={["auto","auto"]} tick={{ fill:"rgba(255,255,255,0.3)", fontSize:10 }}
                tickLine={false} axisLine={false} width={36}/>
              <Tooltip content={<ChartTooltip />}/>
              <Line type="monotone" dataKey="current" stroke="#fbbf24" strokeWidth={2.5}
                dot={false} name="Current" unit="A"/>
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Phase voltage comparison bar */}
        <div style={card}>
          <div style={cardTitle}>Phase Voltage Comparison</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={phaseBarData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
              barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false}/>
              <XAxis dataKey="name" tick={{ fill:"rgba(255,255,255,0.4)", fontSize:12, fontWeight:600 }}
                tickLine={false} axisLine={false}/>
              <YAxis domain={["auto", "auto"]}  tick={{ fill:"rgba(255,255,255,0.3)", fontSize:10 }}
                tickLine={false} axisLine={false} width={36}/>
              <Tooltip content={<ChartTooltip />}/>
              <ReferenceLine y={415} stroke="rgba(34,211,238,0.3)" strokeDasharray="4 4"
                label={{ value:"415V nominal", fill:"rgba(34,211,238,0.5)", fontSize:9, position:"right" }}/>
              <Bar dataKey="value" radius={[6,6,0,0]} name="Voltage" unit="V">
                {phaseBarData.map((_, i) => (
                  <Cell key={i} fill={phaseColors[i]}
                    style={{ filter:`drop-shadow(0 0 6px ${phaseColors[i]}88)` }}/>
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Active Power trend (if available) ── */}
      {history.some(h => h.power > 0) && (
        <div style={card}>
          <div style={cardTitle}>Active Power — Live Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={history} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false}/>
              <XAxis dataKey="time" tick={{ fill:"rgba(255,255,255,0.3)", fontSize:10 }}
                tickLine={false} axisLine={false}/>
              <YAxis domain={["auto","auto"]} tick={{ fill:"rgba(255,255,255,0.3)", fontSize:10 }}
                tickLine={false} axisLine={false} width={40}/>
              <Tooltip content={<ChartTooltip />}/>
              <Line type="monotone" dataKey="power" stroke="#22d3ee" strokeWidth={2}
                dot={false} name="Active Power" unit="kW"/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:0.4; transform:scale(0.8); }
        }
      `}</style>
    </div>
  );
}

// ── Shared style tokens ──────────────────────────────────────────────────────
const card = {
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.07)",
  borderRadius: 12,
  padding: 16,
};
const cardTitle = {
  fontSize: 13,
  fontWeight: 600,
  color: "#e2e8f0",
  marginBottom: 14,
};