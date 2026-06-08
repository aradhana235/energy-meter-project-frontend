export default function VoltagePanel({ devices = [] }) {
  return (
    <div className="panel">
      <div className="panel-title">Phase Voltage</div>

      <div className="phase-grid">
        <div className="phase-card red">
          <h4>Phase R</h4>
          <h2>{devices[0]?.voltage || 0} V</h2>
        </div>

        <div className="phase-card yellow">
          <h4>Phase Y</h4>
          <h2>{devices[1]?.voltage || 0} V</h2>
        </div>

        <div className="phase-card blue">
          <h4>Phase B</h4>
          <h2>{devices[2]?.voltage || 0} V</h2>
        </div>
      </div>
    </div>
  );
}