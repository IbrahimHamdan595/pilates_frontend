'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Search, Filter, Check, X } from 'lucide-react';
import { bookingsApi } from '@/lib/api';
import { formatDate, formatTime, bookingStatusColor } from '@/lib/utils';
import type { Booking } from '@/types';

const STATUS_OPTIONS = ['all', 'pending', 'confirmed', 'cancelled', 'completed'];

export default function AdminBookingsPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const queryClient = useQueryClient();

  const { data: bookings, isLoading } = useQuery<Booking[]>({
    queryKey: ['admin-bookings', status, dateFilter],
    queryFn: () => bookingsApi.list({
      ...(status !== 'all' ? { status } : {}),
      ...(dateFilter ? { date: dateFilter } : {}),
    }),
  });

  const { mutate: updateStatus } = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      bookingsApi.update(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-bookings'] });
      toast.success('Booking updated');
    },
    onError: () => toast.error('Failed to update booking'),
  });

  const filtered = (bookings ?? []).filter((b: Booking) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      (b as any).users?.name?.toLowerCase().includes(q) ||
      (b as any).services?.name?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Bookings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage all client bookings</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client or service…"
            className="w-full pl-9 pr-4 py-2 rounded-lg border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {STATUS_OPTIONS.map((s) => (
            <button key={s} onClick={() => setStatus(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors
                ${status === s ? 'bg-sage-600 text-white' : 'bg-muted text-muted-foreground hover:bg-sage-100'}`}>
              {s}
            </button>
          ))}
        </div>
        <input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}
          className="rounded-lg border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
        {dateFilter && (
          <button onClick={() => setDateFilter('')} className="text-xs text-muted-foreground hover:text-foreground">
            Clear date
          </button>
        )}
      </div>

      {/* Table */}
      <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                {['Client', 'Trainer', 'Service', 'Date & Time', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide first:pl-6 last:pr-6">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {isLoading ? (
                <tr><td colSpan={6} className="py-10 text-center text-muted-foreground">Loading…</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={6} className="py-10 text-center text-muted-foreground">No bookings found.</td></tr>
              ) : (
                filtered.map((b: Booking) => (
                  <tr key={b.id} className="hover:bg-muted/20">
                    <td className="py-3 pl-6 pr-4 font-medium">{(b as any).users?.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">{(b as any).trainers?.users?.name}</td>
                    <td className="py-3 px-4">{(b as any).services?.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {formatDate(b.date)} · {formatTime(b.start_time)}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${bookingStatusColor(b.status)}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 pr-6">
                      <div className="flex items-center gap-2">
                        {b.status === 'pending' && (
                          <button onClick={() => updateStatus({ id: b.id, status: 'confirmed' })}
                            title="Confirm"
                            className="rounded-lg p-1.5 bg-green-100 text-green-700 hover:bg-green-200 transition-colors">
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        )}
                        {!['cancelled', 'completed'].includes(b.status) && (
                          <button onClick={() => updateStatus({ id: b.id, status: 'cancelled' })}
                            title="Cancel"
                            className="rounded-lg p-1.5 bg-red-100 text-red-700 hover:bg-red-200 transition-colors">
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                        {b.status === 'confirmed' && (
                          <button onClick={() => updateStatus({ id: b.id, status: 'completed' })}
                            className="text-xs text-sage-600 hover:underline">
                            Mark done
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
