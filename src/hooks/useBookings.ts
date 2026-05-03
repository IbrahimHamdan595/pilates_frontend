'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { bookingsApi } from '@/lib/api';
import type { Booking } from '@/types';

export function useMyBookings() {
  return useQuery<Booking[]>({
    queryKey: ['my-bookings'],
    queryFn: bookingsApi.my,
  });
}

export function useCancelBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: bookingsApi.cancel,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-bookings'] });
      toast.success('Booking cancelled');
    },
    onError: () => toast.error('Failed to cancel booking'),
  });
}

export function useAvailableSlots(
  trainerId: string,
  date: string,
  serviceId: string,
) {
  return useQuery<string[]>({
    queryKey: ['slots', trainerId, date, serviceId],
    queryFn: () => bookingsApi.slots(trainerId, date, serviceId),
    enabled: !!trainerId && !!date && !!serviceId,
  });
}
