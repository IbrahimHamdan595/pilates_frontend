'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { trainersApi } from '@/lib/api';
import { formatDate, formatTime, bookingStatusColor, getInitials } from '@/lib/utils';
import type { Availability, Booking } from '@/types';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

interface DaySlot { enabled: boolean; start_time: string; end_time: string }
const defaultSlots = (): Record<string, DaySlot> =>
  Object.fromEntries(DAYS.map((d) => [d, { enabled: false, start_time: '09:00', end_time: '17:00' }]));

export default function TrainerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const [slots, setSlots] = useState<Record<string, DaySlot>>(defaultSlots());

  const { data: trainer, isLoading } = useQuery({
    queryKey: ['trainer', id],
    queryFn: () => trainersApi.get(id),
  });

  const { data: bookings } = useQuery<Booking[]>({
    queryKey: ['trainer-bookings', id],
    queryFn: () => trainersApi.bookings(id),
  });

  const { data: availability } = useQuery<Availability[]>({
    queryKey: ['availability', id],
    queryFn: () => trainersApi.availability(id),
  });

  useEffect(() => {
    if (availability && availability.length > 0) {
      const updated = defaultSlots();
      availability.forEach((a: Availability) => {
        updated[a.day_of_week] = { enabled: true, start_time: a.start_time, end_time: a.end_time };
      });
      setSlots(updated);
    }
  }, [availability]);

  const { mutate: saveAvailability, isPending } = useMutation({
    mutationFn: () => {
      const active = DAYS.filter((d) => slots[d].enabled).map((d) => ({
        day_of_week: d,
        start_time: slots[d].start_time,
        end_time: slots[d].end_time,
      }));
      return trainersApi.setAvailability(id, { slots: active });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availability', id] });
      toast.success('Availability updated');
    },
    onError: () => toast.error('Failed to update availability'),
  });

  const toggle = (day: string) =>
    setSlots((p) => ({ ...p, [day]: { ...p[day], enabled: !p[day].enabled } }));
  const setTime = (day: string, f: 'start_time' | 'end_time', v: string) =>
    setSlots((p) => ({ ...p, [day]: { ...p[day], [f]: v } }));

  if (isLoading) return <div className="py-10 text-center text-muted-foreground">Loading…</div>;
  if (!trainer) return <div className="py-10 text-center text-muted-foreground">Trainer not found.</div>;

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Back */}
      <Link href="/admin/trainers" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to Trainers
      </Link>

      {/* Header */}
      <div className="flex items-center gap-5">
        <div className="h-16 w-16 rounded-full bg-sage-200 flex items-center justify-center text-sage-700 text-xl font-bold">
          {getInitials(trainer.users?.name ?? 'T')}
        </div>
        <div>
          <h1 className="font-heading text-2xl font-bold">{trainer.users?.name}</h1>
          <p className="text-muted-foreground text-sm">{trainer.specialization}</p>
          <p className="text-xs text-muted-foreground">{trainer.users?.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Availability */}
        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="font-semibold">Availability Schedule</h2>
          </div>
          <div className="divide-y">
            {DAYS.map((day) => (
              <div key={day} className="flex items-center gap-4 px-6 py-3">
                <button onClick={() => toggle(day)}
                  className={`h-5 w-9 rounded-full transition-colors relative shrink-0
                    ${slots[day].enabled ? 'bg-sage-600' : 'bg-muted'}`}>
                  <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform
                    ${slots[day].enabled ? 'translate-x-4' : 'translate-x-0.5'}`} />
                </button>
                <span className="w-24 text-sm font-medium capitalize">{day}</span>
                {slots[day].enabled ? (
                  <div className="flex items-center gap-2 flex-1">
                    <input type="time" value={slots[day].start_time}
                      onChange={(e) => setTime(day, 'start_time', e.target.value)}
                      className="rounded border px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-sage-500 w-24" />
                    <span className="text-xs text-muted-foreground">–</span>
                    <input type="time" value={slots[day].end_time}
                      onChange={(e) => setTime(day, 'end_time', e.target.value)}
                      className="rounded border px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-sage-500 w-24" />
                  </div>
                ) : (
                  <span className="text-xs text-muted-foreground">Off</span>
                )}
              </div>
            ))}
          </div>
          <div className="px-6 py-4 border-t">
            <button onClick={() => saveAvailability()} disabled={isPending}
              className="flex items-center gap-2 rounded-full bg-sage-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sage-700 disabled:opacity-60 transition-colors">
              <Save className="h-4 w-4" />
              {isPending ? 'Saving…' : 'Save Schedule'}
            </button>
          </div>
        </div>

        {/* Recent bookings */}
        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="font-semibold">Recent Sessions</h2>
          </div>
          <div className="divide-y">
            {(bookings ?? []).slice(0, 8).map((b: Booking) => (
              <div key={b.id} className="px-6 py-3 flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{(b as any).users?.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(b.date)} · {formatTime(b.start_time)}
                  </p>
                  <p className="text-xs text-muted-foreground">{(b as any).services?.name}</p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${bookingStatusColor(b.status)}`}>
                  {b.status}
                </span>
              </div>
            ))}
            {(!bookings || bookings.length === 0) && (
              <p className="px-6 py-8 text-center text-sm text-muted-foreground">No sessions yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
