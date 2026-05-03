'use client';

import { useQuery } from '@tanstack/react-query';
import { servicesApi, trainersApi } from '@/lib/api';
import type { Service, Trainer } from '@/types';

export function useServices() {
  return useQuery<Service[]>({
    queryKey: ['services'],
    queryFn: servicesApi.list,
    staleTime: 5 * 60 * 1000, // 5 minutes — rarely changes
  });
}

export function useTrainers() {
  return useQuery<Trainer[]>({
    queryKey: ['trainers'],
    queryFn: trainersApi.list,
    staleTime: 5 * 60 * 1000,
  });
}
