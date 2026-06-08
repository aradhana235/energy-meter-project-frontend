import { useState, useEffect } from 'react';
export default function CurrentPanel({ devices = [] }) {
  return (
    <div className="panel">
      <div className="panel-title">Phase Current</div>

      <div className="phase-grid">
        <div className="phase-card red">
          <h4>Current R</h4>
          <h2>{devices[0]?.current || 0} A</h2>
        </div>

        <div className="phase-card yellow">
          <h4>Current Y</h4>
          <h2>{devices[1]?.current || 0} A</h2>
        </div>

        <div className="phase-card blue">
          <h4>Current B</h4>
          <h2>{devices[2]?.current || 0} A</h2>
        </div>
      </div>
    </div>
  );
}