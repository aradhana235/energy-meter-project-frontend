import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function EnergyChart() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const energyData = [1920, 1845, 1782, 1891, 1756, 1824, 1847];

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1a1f35',
        borderColor: '#2a3148',
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: (context) => `${context.parsed.y.toLocaleString()} kWh`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 1500,
        max: 2000,
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: {
          font: { size: 11 },
          color: '#9ca3af',
          callback: (value) => value.toLocaleString() + ' kWh'
        }
      },
      x: {
        grid: { display: false },
        ticks: { 
          font: { size: 11 },
          color: '#9ca3af'
        }
      }
    }
  };

  const data = {
    labels: days,
    datasets: [{
      label: 'Energy Consumption (kWh)',
      data: energyData,
      backgroundColor: energyData.map(val => 
        val < 1800 ? 'rgba(16, 185, 129, 0.8)' : 'rgba(59, 130, 246, 0.8)'
      ),
      borderRadius: 8,
      borderSkipped: false
    }]
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-title">📊 Daily Energy Consumption — Last 7 Days</div>
        <div className="panel-actions">
          <button className="btn">Export CSV</button>
        </div>
      </div>
      <div className="panel-body">
        <div className="chart-wrapper" style={{ height: '320px' }}>
          <Bar options={options} data={data} />
        </div>
        <div className="alert alert-success" style={{ marginTop: '1.5rem', marginBottom: 0 }}>
          <div className="alert-icon">✅</div>
          <div className="alert-content">
            <h4>Energy Efficiency: On Target</h4>
            <p>
              Average consumption: 1,854 kWh/day | 4.2% below baseline of 1,935 kWh/day | Savings: ₹3,240/week
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid
// } from 'recharts';

// export default function EnergyChart({ data }) {
//   return (
//     <div className="panel chart-panel full-width">
//       <div className="panel-title">
//         Daily Energy Consumption
//       </div>

//       <ResponsiveContainer width="100%" height={300}>
//         <BarChart data={data}>
//           <CartesianGrid stroke="#1f2937" />

//           <XAxis dataKey="day" stroke="#9ca3af" />

//           <YAxis stroke="#9ca3af" />

//           <Tooltip />

//           <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }