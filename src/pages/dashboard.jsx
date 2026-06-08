// // import Header from "../components/layout/Header";

// // import MetricCard from "../components/cards/MetricCard";

// // import VoltagePanel from "../components/panels/VoltagePanel";
// // import CurrentPanel from "../components/panels/CurrentPanel";
// // import PowerTriangle from "../components/panels/PowerTriangle";

// // import TrendChart from "../components/charts/TrendChart";
// // import EnergyChart from "../components/charts/EnergyChart";
// // import SankeyDiagram from "../components/charts/SankeyDiagram";

// // import SingleLineDiagram from "../components/sld/SingleLineDiagram";

// // const Dashboard = () => {
// // //   return (
// // //     <div className="dashboard-container">

// // //       <Header />

// // //       {/* KPI Cards */}
// // //       <div className="metrics-grid">
// // //         <MetricCard />
// // //         <MetricCard />
// // //         <MetricCard />
// // //         <MetricCard />
// // //       </div>

// // //       {/* Panels */}
// // //       <div className="two-column-grid">
// // //         <VoltagePanel />
// // //         <CurrentPanel />
// // //       </div>

// // //       {/* Analytics */}
// // //       <div className="two-column-grid">
// // //         <PowerTriangle />
// // //         <TrendChart />
// // //       </div>

// // //       {/* Charts */}
// // //       <div className="two-column-grid">
// // //         <EnergyChart />
// // //         <SankeyDiagram />
// // //       </div>

// // //       {/* SLD */}
// // //       <SingleLineDiagram />

// // //     </div>
// // //   );
// // // };

// // // export default Dashboard;
// // return (

// //   <div className="dashboard">

// //     <Header />

// //     {/* KPI ROW */}

// //     <div className="top-grid">

// //       <MetricCard
// //         title="Voltage"
// //         value="417.3"
// //         unit="V"
// //         status="Balanced"
// //       />

// //       <MetricCard
// //         title="Current"
// //         value="138"
// //         unit="A"
// //         status="Normal"
// //         color="#10b981"
// //       />

// //       <MetricCard
// //         title="Active Power"
// //         value="97.5"
// //         unit="kW"
// //         status="Stable"
// //         color="#f59e0b"
// //       />

// //       <MetricCard
// //         title="Energy Today"
// //         value="1847"
// //         unit="kWh"
// //         status="Efficient"
// //         color="#8b5cf6"
// //       />

// //     </div>

// //     {/* SECOND ROW */}

// //     <div className="middle-grid">

// //       <VoltagePanel />

// //       <CurrentPanel />

// //     </div>

// //     {/* THIRD ROW */}

// //     <div className="middle-grid">

// //       <PowerTriangle />

// //       <TrendChart />

// //     </div>

// //     {/* FOURTH ROW */}

// //     <div className="middle-grid">

// //       <EnergyChart />

// //       <SankeyDiagram />

// //     </div>

// //     {/* SLD */}

// //     <SingleLineDiagram />

// //   </div>

// // );
// // };
// //....................................................................................
// export default Dashboard;
import { useState, useEffect, useMemo } from "react";
import { dashboardData, genSparkline } from "../data/dashboardData";

import MetricCard from "../components/cards/MetricCard";
import StatusCard from "../components/cards/StatusCard";
import VoltageChart from "../components/charts/VoltageChart";
import CurrentChart from "../components/charts/CurrentChart";
import PowerChart from "../components/charts/PowerChart";
import SLDDiagram from "../components/sld/SLDDiagram";
import AlarmTable from "../components/tables/AlarmTable";

export default function Dashboard() {
  const [tick, setTick] = useState(0);

  // Simulate live updates every 2 seconds
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2000);
    return () => clearInterval(id);
  }, []);

  // Live-jittered values
  const liveVoltage = (dashboardData.voltage + (Math.random() - 0.5) * 2).toFixed(1);
  const liveCurrent = (dashboardData.current + (Math.random() - 0.5) * 3).toFixed(0);
  const livePower   = (dashboardData.activePower + (Math.random() - 0.5) * 1.5).toFixed(1);

  // Sparkline data (generated once per tick - in production, replace with real API data)
  const sparklines = useMemo(() => ({
    voltage: {
      R: genSparkline(416, 8),
      Y: genSparkline(415, 6),
      B: genSparkline(418, 7),
    },
    current: {
      R: genSparkline(142, 15),
      Y: genSparkline(120, 12),
      B: genSparkline(145, 14),
    },
  }), [tick]);

  const kpiCards = [
    { label: "Voltage (L-L)",  value: liveVoltage, unit: "V",   color: "#22d3ee", sub: "±0.5% nominal" },
    { label: "Current (Avg)",  value: liveCurrent, unit: "A",   color: "#818cf8", sub: "Balanced load" },
    { label: "Active Power",   value: livePower,   unit: "kW",  color: "#34d399", sub: `PF: ${dashboardData.powerFactor}` },
    { label: "Energy Today",   value: "1,847",     unit: "kWh", color: "#fbbf24", sub: "↓4.2% vs baseline" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {kpiCards.map((c) => (
          <MetricCard key={c.label} {...c} />
        ))}
      </div>

      {/* Phase Voltage + Phase Current */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <StatusCard title="Phase Voltage" data={dashboardData.phases.voltage} unit="V" />
        <StatusCard title="Phase Current" data={dashboardData.phases.current} unit="A" />
      </div>

      {/* Power Triangle + Weekly Energy */}
      <PowerChart
        powerTriangle={dashboardData.powerTriangle}
        powerFactor={dashboardData.powerFactor}
        frequency={dashboardData.frequency}
        energyWeek={dashboardData.energyWeek}
      />

      {/* Voltage + Current Trend charts */}
      <VoltageChart data={sparklines.voltage} />
      <CurrentChart data={sparklines.current} />

      {/* Single Line Diagram */}
      <div style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12,
        padding: 20,
      }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 16 }}>
          Interactive Single Line Diagram
        </div>
        <SLDDiagram
          feeders={dashboardData.feeders}
          mainData={{
            voltage: liveVoltage,
            current: liveCurrent,
            activePower: livePower,
            energyToday: dashboardData.energyToday,
          }}
        />
      </div>

      {/* Alarms */}
      <AlarmTable alarms={dashboardData.alarms} />

    </div>
  );
}

// //......................................................................................

// import { useState, useEffect } from "react";

// import MetricCard from "../components/cards/MetricCard";
// import StatusCard from "../components/cards/StatusCard";
// import VoltageChart from "../components/charts/VoltageChart";
// import CurrentChart from "../components/charts/CurrentChart";
// import PowerChart from "../components/charts/PowerChart";
// import SLDDiagram from "../components/sld/SLDDiagram";
// import AlarmTable from "../components/tables/AlarmTable";

// export default function Dashboard() {

//   const [telemetry, setTelemetry] = useState(null);

//   useEffect(() => {

//     const loadData = async () => {
//       try {
//         const res = await fetch(
//           "http://localhost:8080/api/devices/c3ccb780-2ccc-11f1-bdf6-73915c8eb520/latest"
//         );

//         const data = await res.json();

//         setTelemetry(data);

//       } catch (err) {
//         console.error(err);
//       }
//     };

//     loadData();

//     const interval = setInterval(loadData, 5000);

//     return () => clearInterval(interval);

//   }, []);

//   if (!telemetry) {
//     return <h2>Loading...</h2>;
//   }

//   const voltageR = Number(telemetry.voltage_R || 0);
//   const voltageY = Number(telemetry.voltage_Y || 0);
//   const voltageB = Number(telemetry.voltage_B || 0);

//   const current = Number(telemetry.current || 0);

//   const kpiCards = [
//     {
//       label: "Voltage R",
//       value: voltageR,
//       unit: "V",
//       color: "#22d3ee",
//       sub: "R Phase",
//     },
//     {
//       label: "Voltage Y",
//       value: voltageY,
//       unit: "V",
//       color: "#fbbf24",
//       sub: "Y Phase",
//     },
//     {
//       label: "Voltage B",
//       value: voltageB,
//       unit: "V",
//       color: "#818cf8",
//       sub: "B Phase",
//     },
//     {
//       label: "Current",
//       value: current,
//       unit: "A",
//       color: "#34d399",
//       sub: telemetry.currentcolor,
//     },
//   ];

//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

//       {/* KPI Cards */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(4,1fr)",
//           gap: 12,
//         }}
//       >
//         {kpiCards.map((c) => (
//           <MetricCard key={c.label} {...c} />
//         ))}
//       </div>

//       {/* Phase Status */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "1fr 1fr",
//           gap: 12,
//         }}
//       >
//         <StatusCard
//           title="Phase Voltage"
//           unit="V"
//           data={{
//             R: voltageR,
//             Y: voltageY,
//             B: voltageB,
//           }}
//         />

//         <StatusCard
//           title="Current"
//           unit="A"
//           data={{
//             R: current,
//             Y: current,
//             B: current,
//           }}
//         />
//       </div>

//       {/* Existing Components */}
//       <PowerChart />

//       <VoltageChart
//         data={{
//           R: [voltageR],
//           Y: [voltageY],
//           B: [voltageB],
//         }}
//       />

//       <CurrentChart
//         data={{
//           R: [current],
//           Y: [current],
//           B: [current],
//         }}
//       />

//       <div
//         style={{
//           background: "rgba(255,255,255,0.03)",
//           border: "1px solid rgba(255,255,255,0.07)",
//           borderRadius: 12,
//           padding: 20,
//         }}
//       >
//         <div
//           style={{
//             fontSize: 13,
//             fontWeight: 600,
//             color: "#e2e8f0",
//             marginBottom: 16,
//           }}
//         >
//           Interactive Single Line Diagram
//         </div>

//         <SLDDiagram
//           mainData={{
//             voltage: voltageR,
//             current: current,
//             activePower: 0,
//             energyToday: 0,
//           }}
//         />
//       </div>

//       <AlarmTable alarms={[]} />
//     </div>
//   );
// }