'use client';

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';

// Sample monthly data — replace with real API data
const data = [
  { month: 'Oct', revenue: 3200 },
  { month: 'Nov', revenue: 4100 },
  { month: 'Dec', revenue: 3800 },
  { month: 'Jan', revenue: 5200 },
  { month: 'Feb', revenue: 4900 },
  { month: 'Mar', revenue: 6100 },
  { month: 'Apr', revenue: 5800 },
];

interface RevenueChartProps {
  data?: Array<{ month: string; revenue: number }>;
}

export function RevenueChart({ data: propData }: RevenueChartProps) {
  const chartData = propData ?? data;

  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#428260" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#428260" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
        <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false}
          tickFormatter={(v) => `$${v}`} />
        <Tooltip
          formatter={(value: number) => [`$${value}`, 'Revenue']}
          contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 13 }}
        />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke="#428260"
          strokeWidth={2}
          fill="url(#revenueGrad)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
