'use client';

import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Save } from 'lucide-react';
import { trainersApi } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import type { Availability } from '@/types';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

interface DaySlot {
  enabled: boolean;
  start_time: string;
  end_time: string;
}

const defaultSlots = (): Record<string, DaySlot> =>
  Object.fromEntries(DAYS.map((d) => [d, { enabled: false, start_time: '09:00', end_time: '17:00' }]));

export default function TrainerAvailabilityPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [slots, setSlots] = useState<Record<string, DaySlot>>(defaultSlots());

  const { data: trainers } = useQuery({
    queryKey: ['trainers'],
    queryFn: trainersApi.list,
  });
  const trainer = trainers?.find((t: any) => t.user_id === user?.id);

  const { data: existing } = useQuery<Availability[]>({
    queryKey: ['availability', trainer?.id],
    queryFn: () => trainersApi.availability(trainer!.id),
    enabled: !!trainer?.id,
  });

  useEffect(() => {
    if (existing && existing.length > 0) {
      const updated = defaultSlots();
      existing.forEach((a: Availability) => {
        updated[a.day_of_week] = { enabled: true, start_time: a.start_time, end_time: a.end_time };
      });
      setSlots(updated);
    }
  }, [existing]);

  const { mutate: save, isPending } = useMutation({
    mutationFn: () => {
      const active = DAYS
        .filter((d) => slots[d].enabled)
        .map((d) => ({
          day_of_week: d,
          start_time: slots[d].start_time,
          end_time: slots[d].end_time,
        }));
      return trainersApi.setAvailability(trainer!.id, { slots: active });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availability'] });
      toast.success('Availability saved');
    },
    onError: () => toast.error('Failed to save availability'),
  });

  const toggle = (day: string) =>
    setSlots((prev) => ({ ...prev, [day]: { ...prev[day], enabled: !prev[day].enabled } }));

  const setTime = (day: string, field: 'start_time' | 'end_time', value: string) =>
    setSlots((prev) => ({ ...prev, [day]: { ...prev[day], [field]: value } }));

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-heading text-2xl font-bold">My Availability</h1>
        <p className="text-sm text-muted-foreground mt-1">Set the days and hours you&apos;re available to take sessions.</p>
      </div>

      <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
        <div className="divide-y">
          {DAYS.map((day) => (
            <div key={day} className="flex items-center gap-6 px-6 py-4">
              <div className="w-8">
                <button
                  onClick={() => toggle(day)}
                  className={`h-5 w-9 rounded-full transition-colors relative ${slots[day].enabled ? 'bg-sage-600' : 'bg-muted'}`}>
                  <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform
                    ${slots[day].enabled ? 'translate-x-4' : 'translate-x-0.5'}`} />
                </button>
              </div>
              <span className="w-28 text-sm font-medium capitalize">{day}</span>
              {slots[day].enabled ? (
                <div className="flex items-center gap-3 flex-1">
                  <input type="time" value={slots[day].start_time}
                    onChange={(e) => setTime(day, 'start_time', e.target.value)}
                    className="rounded-lg border px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
                  <span className="text-muted-foreground text-sm">to</span>
                  <input type="time" value={slots[day].end_time}
                    onChange={(e) => setTime(day, 'end_time', e.target.value)}
                    className="rounded-lg border px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
                </div>
              ) : (
                <span className="text-sm text-muted-foreground flex-1">Unavailable</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => { if (trainer?.id) save(); }}
        disabled={isPending || !trainer?.id}
        className="flex items-center gap-2 rounded-full bg-sage-600 px-7 py-3 text-sm font-semibold text-white hover:bg-sage-700 disabled:opacity-60 transition-colors">
        <Save className="h-4 w-4" />
        {isPending ? 'Saving…' : 'Save Availability'}
      </button>
    </div>
  );
}
