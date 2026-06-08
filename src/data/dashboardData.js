export const dashboardData = {
  voltage: 417.3,
  current: 136,
  activePower: 97.5,
  energyToday: 1847,

  phases: {
    voltage: { R: 416.6, Y: 415.0, B: 418.5 },
    current: { R: 142.4, Y: 120.4, B: 145.0 },
  },

  powerTriangle: {
    active: 98.4,
    reactive: 28.2,
    apparent: 102,
  },

  powerFactor: 0.98,
  frequency: 49.97,

  feeders: [
    {
      id: 1,
      name: "Pump 1",
      kw: 32.1,
      amps: 134.2,
      status: "normal",
      icon: "⚙",
      voltage: "415V",
      pf: 0.92,
      temp: "42°C",
      runHours: 1248,
      efficiency: "92%",
      phases: { R: 44.7, Y: 44.8, B: 44.7 },
    },
    {
      id: 2,
      name: "Compressor",
      kw: 32.3,
      amps: 126.8,
      status: "alarm",
      icon: "🌀",
      voltage: "415V",
      pf: 0.88,
      temp: "67°C",
      runHours: 892,
      efficiency: "78%",
      phases: { R: 42.3, Y: 42.5, B: 42.0 },
    },
    {
      id: 3,
      name: "Lighting",
      kw: 21.3,
      amps: 131.6,
      status: "normal",
      icon: "💡",
      voltage: "415V",
      pf: 0.97,
      temp: "31°C",
      runHours: 3200,
      efficiency: "97%",
      phases: { R: 43.9, Y: 43.7, B: 44.0 },
    },
    {
      id: 4,
      name: "HVAC",
      kw: 22.2,
      amps: 133.5,
      status: "normal",
      icon: "❄",
      voltage: "415V",
      pf: 0.94,
      temp: "38°C",
      runHours: 2100,
      efficiency: "94%",
      phases: { R: 44.5, Y: 44.3, B: 44.7 },
    },
    {
      id: 5,
      name: "Motor A",
      kw: 18.7,
      amps: 90.2,
      status: "off",
      icon: "⚡",
      voltage: "415V",
      pf: 0.0,
      temp: "28°C",
      runHours: 560,
      efficiency: "—",
      phases: { R: 0, Y: 0, B: 0 },
    },
  ],

  energyWeek: [
    { day: "Mon", kwh: 1820 },
    { day: "Tue", kwh: 1650 },
    { day: "Wed", kwh: 1380 },
    { day: "Thu", kwh: 1760 },
    { day: "Fri", kwh: 1420 },
    { day: "Sat", kwh: 1540 },
    { day: "Sun", kwh: 1640 },
  ],

  alarms: [
    {
      level: "CRITICAL",
      msg: "Compressor overcurrent detected",
      time: "11:42:15",
      feeder: "Compressor",
      color: "#ef4444",
    },
    {
      level: "WARNING",
      msg: "Phase B voltage deviation > 2%",
      time: "11:38:02",
      feeder: "Main Incomer",
      color: "#fbbf24",
    },
    {
      level: "INFO",
      msg: "Motor A manually switched off",
      time: "10:15:44",
      feeder: "Motor A",
      color: "#60a5fa",
    },
    {
      level: "INFO",
      msg: "Energy target met for the day",
      time: "09:00:00",
      feeder: "System",
      color: "#34d399",
    },
  ],
};

// Sparkline generator utility
export const genSparkline = (base, noise, points = 60) =>
  Array.from({ length: points }, (_, i) =>
    base + Math.sin(i * 0.3) * noise + (Math.random() - 0.5) * noise * 0.5
  );