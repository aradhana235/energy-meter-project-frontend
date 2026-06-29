// import { useState, useEffect } from 'react';
// import Header from './components/layout/Header';
// import MetricCard from './components/cards/MetricCard';
// import VoltagePanel from './components/panels/VoltagePanel';
// import CurrentPanel from './components/panels/CurrentPanel';
// import PowerTriangle from './components/panels/PowerTriangle';
// import TrendChart from './components/charts/TrendChart';
// import EnergyChart from './components/charts/EnergyChart';
// import SingleLineDiagram from './components/sld/SingleLineDiagram';
// import DeviceModal from './components/modals/DeviceModal';
// import SankeyDiagram from './components/charts/SankeyDiagram';

// import {
//   devices as initialDevices,
//   trendData,
//   energyData
// } from './data/devices';

// export default function App() {
//   const [selectedDevice, setSelectedDevice] = useState(null);
// const [devices, setDevices] = useState(initialDevices);
// useEffect(() => {
//   const interval = setInterval(() => {
//     setDevices(prev =>
//       prev.map(d => ({
//         ...d,
//         voltage: +(410 + Math.random() * 10).toFixed(1),
//         current: +(120 + Math.random() * 30).toFixed(1),
//         kw: +(20 + Math.random() * 15).toFixed(1)
//       }))
//     );
//   }, 2000);

//   return () => clearInterval(interval);
// }, []);
//   return (
//     <div className="dashboard">

//       <Header />

//       <div className="metrics-grid">

//         <MetricCard
//           title="Voltage"
//           value="417.3"
//           unit="V"
//           status="Balanced"
//           color="#60a5fa"
//         />

//         <MetricCard
//           title="Current"
//           value="138"
//           unit="A"
//           status="Normal"
//           color="#f59e0b"
//         />

//         <MetricCard
//           title="Active Power"
//           value="97.5"
//           unit="kW"
//           status="Stable"
//           color="#34d399"
//         />

//         <MetricCard
//           title="Energy Today"
//           value="1847"
//           unit="kWh"
//           status="Efficient"
//           color="#a78bfa"
//         />

//       </div>

//       <div className="dashboard-grid">
// <VoltagePanel devices={devices} />
// <CurrentPanel devices={devices} />

//         <PowerTriangle />

//         <TrendChart
//           title="Voltage Trend"
//           data={trendData}
//           lines={[
//             {
//               dataKey: 'r',
//               color: '#ef4444'
//             },
//             {
//               dataKey: 'y',
//               color: '#f59e0b'
//             },
//             {
//               dataKey: 'b',
//               color: '#3b82f6'
//             }
//           ]}
//         />

//         <TrendChart
//           title="Current Trend"
//           data={trendData}
//           lines={[
//             {
//               dataKey: 'current',
//               color: '#10b981'
//             }
//           ]}
//         />

//         <TrendChart
//           title="Power Trend"
//           data={trendData}
//           lines={[
//             {
//               dataKey: 'power',
//               color: '#f59e0b'
//             }
//           ]}
//         />

//         <EnergyChart data={energyData} />

//         <SingleLineDiagram
//           devices={devices}
//           onSelect={setSelectedDevice}
//         />

//         <SankeyDiagram devices={devices} />

//       </div>

//       <DeviceModal
//         device={selectedDevice}
//         onClose={() => setSelectedDevice(null)}
//       />

//     </div>
//   );
import { useState, useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";

import Dashboard from "./pages/Dashboard";
import MetersPage from "./pages/MetersPage";
import MeterDashboard from "./pages/MeterDashboard";

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [meters, setMeters] = useState([]);
  const [selectedMeter, setSelectedMeter] = useState(null);
useEffect(() => {
  fetch("http://localhost:8080/api/devices")
    .then((res) => res.json())
    .then((data) => {
      setMeters(data);

      if (data.length > 0) {
        setSelectedMeter(data[0]);
      }
    })
    .catch(console.error);
}, []);
  // In a real app, render different page components based on activeTab.
  // Here Dashboard renders all sections; SLD/Alarms/Trends are sub-sections.
  return (
    <div style={{ minHeight: "100vh", background: "#050d18", color: "#e2e8f0" }}>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar
  activeTab={activeTab}
  onTabChange={setActiveTab}
  meters={meters}
  onMeterSelect={setSelectedMeter}
/>

        {/* <main
          style={{
            flex: 1,
            padding: "20px 24px 40px",
            overflowY: "auto",
            minWidth: 0,
          }}
        >
         {activeTab === "overview" && selectedMeter && (
  <MeterDashboard meter={selectedMeter} />
)}

{activeTab === "trends" && (
  <MetersPage />
)}
        </main> */}
        <main
  style={{
    flex: 1,
    padding: "20px 24px 40px",
    overflowY: "auto",
    minWidth: 0,
  }}
>
  {activeTab === "overview" && (
    <Dashboard />
  )}

  {activeTab === "trends" && (
    <MetersPage />
  )}
    {activeTab === "meter" && selectedMeter && (
    <MeterDashboard meter={selectedMeter} />
  )}
</main>
      </div>
    </div>
  );
}