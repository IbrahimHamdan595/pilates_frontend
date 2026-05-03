'use client';

import { useQuery } from '@tanstack/react-query';
import { DollarSign, Calendar, Users, TrendingUp } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { BookingsChart } from '@/components/dashboard/BookingsChart';
import { bookingsApi, paymentsApi, usersApi } from '@/lib/api';
import { formatCurrency, formatDate, bookingStatusColor } from '@/lib/utils';
import type { Booking } from '@/types';

export default function AdminDashboard() {
  const { data: bookingStats } = useQuery({ queryKey: ['booking-stats'], queryFn: bookingsApi.stats });
  const { data: revenueStats } = useQuery({ queryKey: ['revenue-stats'], queryFn: paymentsApi.stats });
  const { data: userStats } = useQuery({ queryKey: ['user-stats'], queryFn: usersApi.stats });
  const { data: recentBookings } = useQuery<Booking[]>({
    queryKey: ['recent-bookings'],
    queryFn: () => bookingsApi.list({ status: undefined }),
  });

  const revenueGrowth = revenueStats
    ? revenueStats.lastMonth > 0
      ? Math.round(((revenueStats.thisMonth - revenueStats.lastMonth) / revenueStats.lastMonth) * 100)
      : 0
    : 0;

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-sm text-muted-foreground mt-1">Welcome back, Admin. Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(revenueStats?.total ?? 0)}
          subtitle="All time"
          icon={DollarSign}
          trend={{ value: revenueGrowth, label: 'vs last month' }}
          iconClassName="bg-green-100 text-green-600"
        />
        <StatCard
          title="Total Bookings"
          value={bookingStats?.total ?? 0}
          subtitle={`${bookingStats?.today ?? 0} today`}
          icon={Calendar}
          iconClassName="bg-sage-100 text-sage-600"
        />
        <StatCard
          title="Active Clients"
          value={userStats?.clients ?? 0}
          subtitle={`${userStats?.trainers ?? 0} trainers`}
          icon={Users}
          iconClassName="bg-blue-100 text-blue-600"
        />
        <StatCard
          title="This Month"
          value={bookingStats?.thisMonth ?? 0}
          subtitle="bookings"
          icon={TrendingUp}
          iconClassName="bg-gold-100 text-gold-600"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="font-semibold text-foreground mb-1">Revenue Overview</h2>
          <p className="text-xs text-muted-foreground mb-5">Monthly revenue trend</p>
          <RevenueChart />
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="font-semibold text-foreground mb-1">Bookings This Week</h2>
          <p className="text-xs text-muted-foreground mb-5">Sessions by day</p>
          <BookingsChart />
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <h2 className="font-semibold text-foreground">Recent Bookings</h2>
          <a href="/admin/bookings" className="text-xs text-sage-600 font-medium hover:underline">View all</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wide">Client</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide">Service</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide">Date</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</th>
                <th className="text-right py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wide">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(recentBookings ?? []).slice(0, 8).map((b: Booking) => (
                <tr key={b.id} className="hover:bg-muted/20 transition-colors">
                  <td className="py-3 px-6 font-medium">{(b as any).users?.name}</td>
                  <td className="py-3 px-4 text-muted-foreground">{(b as any).services?.name}</td>
                  <td className="py-3 px-4 text-muted-foreground">{formatDate(b.date)}</td>
                  <td className="py-3 px-4">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${bookingStatusColor(b.status)}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="py-3 px-6 text-right font-medium">
                    {formatCurrency((b as any).services?.price ?? 0)}
                  </td>
                </tr>
              ))}
              {(!recentBookings || recentBookings.length === 0) && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-muted-foreground text-sm">
                    No bookings yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
