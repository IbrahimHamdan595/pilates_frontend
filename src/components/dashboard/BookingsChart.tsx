'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts';

const data = [
  { day: 'Mon', bookings: 8 },
  { day: 'Tue', bookings: 12 },
  { day: 'Wed', bookings: 10 },
  { day: 'Thu', bookings: 14 },
  { day: 'Fri', bookings: 16 },
  { day: 'Sat', bookings: 20 },
  { day: 'Sun', bookings: 7 },
];

interface BookingsChartProps {
  data?: Array<{ day: string; bookings: number }>;
}

export function BookingsChart({ data: propData }: BookingsChartProps) {
  const chartData = propData ?? data;

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
        <XAxis dataKey="day" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
        <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
        <Tooltip
          formatter={(v: number) => [v, 'Bookings']}
          contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 13 }}
          cursor={{ fill: '#f3f4f6' }}
        />
        <Bar dataKey="bookings" radius={[4, 4, 0, 0]}>
          {chartData.map((_, i) => (
            <Cell
              key={i}
              fill={i === chartData.length - 2 ? '#428260' : '#c2daca'}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
