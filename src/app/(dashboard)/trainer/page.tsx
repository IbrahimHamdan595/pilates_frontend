'use client';

import { useQuery } from '@tanstack/react-query';
import { Calendar, Users, Clock, CheckCircle } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { trainersApi } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { formatDate, formatTime, bookingStatusColor } from '@/lib/utils';
import type { Booking } from '@/types';

export default function TrainerDashboard() {
  const { user } = useAuth();

  // For a real trainer, we'd look up their trainer record by user id
  // Here we fetch trainer list and match by user id
  const { data: trainers } = useQuery({
    queryKey: ['trainers'],
    queryFn: trainersApi.list,
  });

  const trainer = trainers?.find((t: any) => t.user_id === user?.id);

  const { data: bookings, isLoading } = useQuery<Booking[]>({
    queryKey: ['trainer-bookings', trainer?.id],
    queryFn: () => trainersApi.bookings(trainer!.id),
    enabled: !!trainer?.id,
  });

  const today = new Date().toISOString().split('T')[0];
  const todayBookings = (bookings ?? []).filter((b: Booking) => b.date === today);
  const upcoming = (bookings ?? []).filter((b: Booking) => b.date >= today && b.status !== 'cancelled');
  const completed = (bookings ?? []).filter((b: Booking) => b.status === 'completed');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-bold">My Schedule</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Welcome back, {user?.name}. Here&apos;s your session overview.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StatCard title="Today's Sessions" value={todayBookings.length}
          icon={Clock} iconClassName="bg-sage-100 text-sage-600" />
        <StatCard title="Upcoming" value={upcoming.length}
          icon={Calendar} iconClassName="bg-blue-100 text-blue-600" />
        <StatCard title="Completed" value={completed.length}
          icon={CheckCircle} iconClassName="bg-green-100 text-green-600" />
      </div>

      {/* Today's sessions */}
      {todayBookings.length > 0 && (
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Clock className="h-4 w-4 text-sage-600" /> Today&apos;s Sessions
          </h2>
          <div className="space-y-3">
            {todayBookings.map((b: Booking) => (
              <div key={b.id} className="flex items-center gap-4 p-4 rounded-xl bg-sage-50 border border-sage-100">
                <div className="text-center min-w-[60px]">
                  <p className="text-sm font-bold text-sage-700">{formatTime(b.start_time)}</p>
                  <p className="text-xs text-muted-foreground">{formatTime(b.end_time)}</p>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{(b as any).users?.name}</p>
                  <p className="text-xs text-muted-foreground">{(b as any).services?.name}</p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${bookingStatusColor(b.status)}`}>
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All bookings */}
      <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="font-semibold">All Bookings</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30">
              {['Client', 'Service', 'Date', 'Time', 'Status'].map((h) => (
                <th key={h} className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide first:pl-6 last:pr-6">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading ? (
              <tr><td colSpan={5} className="py-10 text-center text-muted-foreground">Loading…</td></tr>
            ) : (bookings ?? []).length === 0 ? (
              <tr><td colSpan={5} className="py-10 text-center text-muted-foreground">No sessions yet.</td></tr>
            ) : (bookings ?? []).map((b: Booking) => (
              <tr key={b.id} className="hover:bg-muted/20">
                <td className="py-3 pl-6 pr-4 font-medium">{(b as any).users?.name}</td>
                <td className="py-3 px-4 text-muted-foreground">{(b as any).services?.name}</td>
                <td className="py-3 px-4 text-muted-foreground">{formatDate(b.date)}</td>
                <td className="py-3 px-4 text-muted-foreground">{formatTime(b.start_time)}</td>
                <td className="py-3 px-4 pr-6">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${bookingStatusColor(b.status)}`}>
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
