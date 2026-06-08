import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

export default function TrendChart({
  title,
  data = [],
  lines = []
}) {
  return (
    <div className="panel chart-panel">
      <div className="panel-title">{title}</div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid stroke="#1f2937" />

          <XAxis dataKey="time" stroke="#9ca3af" />

          <YAxis stroke="#9ca3af" />

          <Tooltip />

          <Legend />

          {lines.map((line, index) => (
            <Line
              key={index}
              type="monotone"
              dataKey={line.dataKey}
              stroke={line.color}
              strokeWidth={2}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}