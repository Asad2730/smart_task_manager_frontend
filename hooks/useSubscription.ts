// hooks/useSubscription.ts
'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export interface Subscription {
  _id: string;
  user: string;
  plan: 'free' | 'premium';
  status: 'active' | 'inactive' | 'canceled';
  currentPeriodEnd: string;
}

export function useSubscription() {
  return useQuery({
    queryKey: ['subscription'],
    queryFn: async (): Promise<Subscription> => {
      const response = await api.get('/api/subscription/status');
      return response.data;
    },
  });
}