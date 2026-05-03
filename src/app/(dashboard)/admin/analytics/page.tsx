'use client';

import { useQuery } from '@tanstack/react-query';
import { DollarSign, TrendingUp, Calendar, Users } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { BookingsChart } from '@/components/dashboard/BookingsChart';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { bookingsApi, paymentsApi, usersApi } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

const SERVICE_COLORS = ['#428260', '#65a07f', '#96c0a5', '#c2daca', '#d8961e', '#e5b23c'];

export default function AnalyticsPage() {
  const { data: bookingStats } = useQuery({ queryKey: ['booking-stats'], queryFn: bookingsApi.stats });
  const { data: revenueStats } = useQuery({ queryKey: ['revenue-stats'], queryFn: paymentsApi.stats });
  const { data: userStats } = useQuery({ queryKey: ['user-stats'], queryFn: usersApi.stats });

  const serviceData = [
    { name: 'Reformer', value: 38 },
    { name: 'Private', value: 25 },
    { name: 'Rehab', value: 18 },
    { name: 'Mat', value: 12 },
    { name: 'Other', value: 7 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-bold">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Clinic performance and trends overview</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard title="Total Revenue" value={formatCurrency(revenueStats?.total ?? 0)}
          icon={DollarSign} iconClassName="bg-green-100 text-green-600"
          trend={{ value: 12, label: 'vs last month' }} />
        <StatCard title="This Month" value={formatCurrency(revenueStats?.thisMonth ?? 0)}
          icon={TrendingUp} iconClassName="bg-sage-100 text-sage-600" />
        <StatCard title="Total Bookings" value={bookingStats?.total ?? 0}
          icon={Calendar} iconClassName="bg-blue-100 text-blue-600" />
        <StatCard title="Total Clients" value={userStats?.clients ?? 0}
          icon={Users} iconClassName="bg-gold-100 text-gold-600" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="font-semibold mb-1">Revenue Trend</h2>
          <p className="text-xs text-muted-foreground mb-5">Monthly revenue over time</p>
          <RevenueChart />
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="font-semibold mb-1">Bookings by Service</h2>
          <p className="text-xs text-muted-foreground mb-5">Session distribution</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={serviceData} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                dataKey="value" paddingAngle={3}>
                {serviceData.map((_, i) => (
                  <Cell key={i} fill={SERVICE_COLORS[i % SERVICE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v: number) => [`${v}%`, '']} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bookings by day */}
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <h2 className="font-semibold mb-1">Weekly Booking Volume</h2>
        <p className="text-xs text-muted-foreground mb-5">Sessions booked per day this week</p>
        <BookingsChart />
      </div>
    </div>
  );
}
