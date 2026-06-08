export default function SankeyDiagram({ devices }) {
  return (
    <div className="panel full-width">
      <div className="panel-title">
        Energy Flow
      </div>

      <div className="sankey-layout">

        <div className="source-box">
          GRID
        </div>

        <div className="flow-lines">
          {devices.map(device => (
            <div key={device.id} className="flow-row">
              <div className="flow-bar"></div>
              <span>{device.name}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}