export default function PhasePanel() {

  const phases = [
    {
      name: "R Phase",
      value: 238,
      load: 82,
      className: "phase-r",
    },

    {
      name: "Y Phase",
      value: 241,
      load: 76,
      className: "phase-y",
    },

    {
      name: "B Phase",
      value: 239,
      load: 79,
      className: "phase-b",
    },
  ];

  return (
    <div className="panel">

      <div className="panel-header">

        <div className="panel-title">
          ⚡ Phase Voltages
        </div>

      </div>

      <div className="panel-body">

        <div className="phase-grid">

          {phases.map((phase, index) => (

            <div
              key={index}
              className={`phase-card ${phase.className}`}
            >

              <div className="phase-label">
                {phase.name}
              </div>

              <div className="phase-value">
                {phase.value}V
              </div>

              <div className="phase-bar">

                <div
                  className="phase-bar-fill"
                  style={{
                    width: `${phase.load}%`,
                  }}
                />

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}