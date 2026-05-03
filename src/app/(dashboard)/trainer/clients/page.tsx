'use client';

import { useQuery } from '@tanstack/react-query';
import { Users } from 'lucide-react';
import { trainersApi } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { formatDate, getInitials } from '@/lib/utils';
import type { Booking } from '@/types';

export default function TrainerClientsPage() {
  const { user } = useAuth();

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

  // Deduplicate clients
  const clientMap = new Map<string, any>();
  (bookings ?? []).forEach((b: Booking) => {
    const c = (b as any).users;
    if (c && !clientMap.has(c.id)) {
      clientMap.set(c.id, { ...c, sessions: 0, lastSession: b.date });
    }
    if (clientMap.has(c?.id)) {
      const entry = clientMap.get(c.id);
      entry.sessions += 1;
      if (b.date > entry.lastSession) entry.lastSession = b.date;
    }
  });
  const clients = Array.from(clientMap.values());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">My Clients</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {clients.length} client{clients.length !== 1 ? 's' : ''} worked with
        </p>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Loading…</p>
      ) : clients.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <Users className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">No clients yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {clients.map((c) => (
            <div key={c.id} className="rounded-xl border bg-card p-5 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-sage-200 flex items-center justify-center text-sage-700 font-semibold text-sm">
                  {getInitials(c.name)}
                </div>
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.email}</p>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <div className="text-center">
                  <p className="font-bold text-sage-700">{c.sessions}</p>
                  <p className="text-xs text-muted-foreground">Sessions</p>
                </div>
                <div className="text-center">
                  <p className="font-medium text-foreground text-xs">{formatDate(c.lastSession)}</p>
                  <p className="text-xs text-muted-foreground">Last Session</p>
                </div>
                {c.phone && (
                  <div className="text-center">
                    <p className="text-xs font-medium">{c.phone}</p>
                    <p className="text-xs text-muted-foreground">Phone</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
