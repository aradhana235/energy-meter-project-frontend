import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

export default function PowerTriangle() {
  return (
    <div className="panel">
      <div className="panel-title">
        Power Triangle
      </div>

      <div className="gauge-grid">
        <div>
          <CircularProgressbar value={98} text="98.4" />
          <p>Active Power</p>
        </div>

        <div>
          <CircularProgressbar value={70} text="28.2" />
          <p>Reactive</p>
        </div>

        <div>
          <CircularProgressbar value={85} text="102" />
          <p>Apparent</p>
        </div>
      </div>

      <div className="power-info">
        <div>
          <h3>0.98</h3>
          <p>Power Factor</p>
        </div>

        <div>
          <h3>49.97</h3>
          <p>Frequency</p>
        </div>
      </div>
    </div>
  );
}