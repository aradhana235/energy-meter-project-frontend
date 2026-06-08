export default function DeviceModal({
  device,
  onClose
}) {
  if (!device) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-box"
        onClick={e => e.stopPropagation()}
      >
        <h2>{device.name}</h2>

        <div className="modal-grid">
          <div>
            <h4>Voltage</h4>
            <p>{device.voltage} V</p>
          </div>

          <div>
            <h4>Current</h4>
            <p>{device.current} A</p>
          </div>

          <div>
            <h4>Power</h4>
            <p>{device.kw} kW</p>
          </div>

          <div>
            <h4>Power Factor</h4>
            <p>{device.pf}</p>
          </div>
        </div>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}