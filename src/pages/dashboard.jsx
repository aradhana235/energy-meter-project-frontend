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
// import { useState, useEffect, useMemo } from "react";
// import { dashboardData, genSparkline } from "../data/dashboardData";

// import MetricCard from "../components/cards/MetricCard";
// import StatusCard from "../components/cards/StatusCard";
// import VoltageChart from "../components/charts/VoltageChart";
// import CurrentChart from "../components/charts/CurrentChart";
// import PowerChart from "../components/charts/PowerChart";
// import SLDDiagram from "../components/sld/SLDDiagram";
// import AlarmTable from "../components/tables/AlarmTable";
// import EnergyChart   from "../components/charts/EnergyChart";   //
// export default function Dashboard() {
//   const [tick, setTick] = useState(0);

//   // Simulate live updates every 2 seconds
//   useEffect(() => {
//     const id = setInterval(() => setTick((t) => t + 1), 2000);
//     return () => clearInterval(id);
//   }, []);

//   // Live-jittered values
//   const liveVoltage = (dashboardData.voltage + (Math.random() - 0.5) * 2).toFixed(1);
//   const liveCurrent = (dashboardData.current + (Math.random() - 0.5) * 3).toFixed(0);
//   const livePower   = (dashboardData.activePower + (Math.random() - 0.5) * 1.5).toFixed(1);

//   // Sparkline data (generated once per tick - in production, replace with real API data)
//   const sparklines = useMemo(() => ({
//     voltage: {
//       R: genSparkline(416, 8),
//       Y: genSparkline(415, 6),
//       B: genSparkline(418, 7),
//     },
//     current: {
//       R: genSparkline(142, 15),
//       Y: genSparkline(120, 12),
//       B: genSparkline(145, 14),
//     },
//   }), [tick]);

//   const kpiCards = [
//     { label: "Voltage (L-L)",  value: liveVoltage, unit: "V",   color: "#22d3ee", sub: "±0.5% nominal" },
//     { label: "Current (Avg)",  value: liveCurrent, unit: "A",   color: "#818cf8", sub: "Balanced load" },
//     { label: "Active Power",   value: livePower,   unit: "kW",  color: "#34d399", sub: `PF: ${dashboardData.powerFactor}` },
//     { label: "Energy Today",   value: "1,847",     unit: "kWh", color: "#fbbf24", sub: "↓4.2% vs baseline" },
//   ];

//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

//       {/* KPI Row */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
//         {kpiCards.map((c) => (
//           <MetricCard key={c.label} {...c} />
//         ))}
//       </div>

//       {/* Phase Voltage + Phase Current */}
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
//         <StatusCard title="Phase Voltage" data={dashboardData.phases.voltage} unit="V" />
//         <StatusCard title="Phase Current" data={dashboardData.phases.current} unit="A" />
//       </div>

//       {/* Power Triangle + Weekly Energy */}
//       <PowerChart
//         powerTriangle={dashboardData.powerTriangle}
//         powerFactor={dashboardData.powerFactor}
//         frequency={dashboardData.frequency}
//         energyWeek={dashboardData.energyWeek}
//       />

//       {/* Voltage + Current Trend charts */}
//       <VoltageChart data={sparklines.voltage} />
//       <CurrentChart data={sparklines.current} />
//     <EnergyChart weekData={dashboardData.energyWeek} />
//       {/* Single Line Diagram */}
//       <div style={{
//         background: "rgba(255,255,255,0.03)",
//         border: "1px solid rgba(255,255,255,0.07)",
//         borderRadius: 12,
//         padding: 20,
//       }}>
//         <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 16 }}>
//           Interactive Single Line Diagram
//         </div>
//         <SLDDiagram
//           feeders={dashboardData.feeders}
//           mainData={{
//             voltage: liveVoltage,
//             current: liveCurrent,
//             activePower: livePower,
//             energyToday: dashboardData.energyToday,
//           }}
//         />
//       </div>

//       {/* Alarms */}
//       <AlarmTable alarms={dashboardData.alarms} />

//     </div>
//   );
// }
import { useState, useEffect, useMemo } from "react";

import MetricCard from "../components/cards/MetricCard";
import StatusCard from "../components/cards/StatusCard";
import VoltageChart from "../components/charts/VoltageChart";
import CurrentChart from "../components/charts/CurrentChart";
import PowerChart from "../components/charts/PowerChart";
import SLDDiagram from "../components/sld/SLDDiagram";
import AlarmTable from "../components/tables/AlarmTable";
import EnergyChart from "../components/charts/EnergyChart";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const meter = data?.[0];

  // ─────────────────────────────────────────────
  // FETCH OVERVIEW (ONLY ONE SOURCE OF TRUTH)
  // ─────────────────────────────────────────────
  useEffect(() => {
    const fetchOverview = () => {
      fetch("http://localhost:8080/api/devices/overview")
        .then((res) => {
          if (!res.ok) throw new Error("API failed");
          return res.json();
        })
        .then((result) => {
          setData(result);
          setLoading(false);
          setError(null);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    };

    fetchOverview(); // initial load

    const id = setInterval(fetchOverview, 5000); // auto refresh

    return () => clearInterval(id);
  }, []);

  // ─────────────────────────────────────────────
  // LOADING / ERROR STATES
  // ─────────────────────────────────────────────
  if (loading) return <h2>Loading dashboard...</h2>;
  if (error) return <h2 style={{ color: "red" }}>Error: {error}</h2>;

  // ─────────────────────────────────────────────
  // KPI CARDS
  // ─────────────────────────────────────────────
  const kpiCards = meter
    ? [
        {
          label: "Voltage R",
          value: Number(meter.voltageR ?? 0).toFixed(1),
          unit: "V",
          color: "#22d3ee",
          sub: meter.name,
        },
        {
          label: "Current",
          value: Number(meter.current ?? 0).toFixed(1),
          unit: "A",
          color: "#818cf8",
          sub: "Live Data",
        },
        {
          label: "Voltage Y",
          value: Number(meter.voltageY ?? 0).toFixed(1),
          unit: "V",
          color: "#fbbf24",
          sub: "Live Data",
        },
        {
          label: "Voltage B",
          value: Number(meter.voltageB ?? 0).toFixed(1),
          unit: "V",
          color: "#34d399",
          sub: "Live Data",
        },
      ]
    : [];

  // ─────────────────────────────────────────────
  // UI
  // ─────────────────────────────────────────────
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {kpiCards.map((c) => (
          <MetricCard key={c.label} {...c} />
        ))}
      </div>

      {/* Phase Voltage */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
        <StatusCard
          title="Phase Voltage"
          data={{
            R: meter?.voltageR ?? 0,
            Y: meter?.voltageY ?? 0,
            B: meter?.voltageB ?? 0,
          }}
          unit="V"
        />
      </div>

      {/* Power Chart */}
      <PowerChart
        powerTriangle={{
          active: 0,
          reactive: 0,
          apparent: 0,
        }}
        powerFactor={0}
        frequency={meter?.frequency ?? 0}
        energyWeek={[]}
      />

      {/* Charts */}
      <VoltageChart data={{ R: [], Y: [], B: [] }} />
      <CurrentChart data={{ R: [], Y: [], B: [] }} />

      {/* Energy */}
      <EnergyChart weekData={[]} />

      {/* SLD */}
      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 12,
          padding: 20,
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 16 }}>
          Single Line Diagram
        </div>

        <SLDDiagram
          feeders={[]}
          mainData={{
            voltage: meter?.voltageR ?? 0,
            current: meter?.current ?? 0,
            activePower: 0,
            energyToday: 0,
          }}
        />
      </div>

      {/* Alarms */}
      <AlarmTable alarms={[]} />

    </div>
  );
}