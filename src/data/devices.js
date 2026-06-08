export const devices = [
  {
    id: 1,
    name: 'Pump 1',
    kw: 24.5,
    kva: 27.8,
    kvar: 11.2,
    pf: 0.92,
    voltage: 415,
    current: 37.2,
    status: 'running'
  },
  {
    id: 2,
    name: 'Compressor',
    kw: 32.8,
    kva: 40.6,
    kvar: 19.4,
    pf: 0.84,
    voltage: 415,
    current: 43.5,
    status: 'warning'
  },
  {
    id: 3,
    name: 'Lighting',
    kw: 14.2,
    kva: 16.4,
    kvar: 8.6,
    pf: 0.91,
    voltage: 415,
    current: 23.4,
    status: 'running'
  },
  {
    id: 4,
    name: 'HVAC',
    kw: 18.5,
    kva: 20.8,
    kvar: 9.8,
    pf: 0.89,
    voltage: 416,
    current: 27.8,
    status: 'running'
  }
];

export const trendData = [
  { time: '1 AM', r: 414, y: 416, b: 415, current: 129, power: 88 },
  { time: '4 AM', r: 415, y: 417, b: 416, current: 132, power: 92 },
  { time: '8 AM', r: 416, y: 415, b: 417, current: 135, power: 96 },
  { time: '12 PM', r: 417, y: 416, b: 415, current: 138, power: 98 },
  { time: '4 PM', r: 415, y: 417, b: 416, current: 140, power: 102 },
  { time: '8 PM', r: 416, y: 418, b: 417, current: 136, power: 95 }
];

export const energyData = [
  { day: 'Mon', value: 1450 },
  { day: 'Tue', value: 1320 },
  { day: 'Wed', value: 1260 },
  { day: 'Thu', value: 1410 },
  { day: 'Fri', value: 1210 },
  { day: 'Sat', value: 1290 },
  { day: 'Sun', value: 1350 }
];