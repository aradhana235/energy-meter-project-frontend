import { useEffect, useState } from "react";

export default function Header() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          hour12: false,
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <div className="logo-section">
        <div className="logo">⚡</div>

        <div className="company-info">
          <h1>Alphacore Technologies Pvt Ltd</h1>
          <p>Real-time Energy Monitoring System</p>
        </div>
      </div>

      <div className="header-stats">
        <div className="live-indicator">
          <div className="live-dot"></div>
          LIVE DATA
        </div>

        <div className="clock">{time}</div>
      </div>
    </header>
  );
}