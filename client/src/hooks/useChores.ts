import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as api from '../api/client';
import { CreateChoreBody } from '../types';

export function useChores() {
  return useQuery({ queryKey: ['chores'], queryFn: api.getChores });
}

export function useCreateChore() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.createChore,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['chores'] });
      qc.invalidateQueries({ queryKey: ['calendarEvents'] });
    },
  });
}

export function useUpdateChore() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateChoreBody> }) =>
      api.updateChore(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['chores'] });
      qc.invalidateQueries({ queryKey: ['calendarEvents'] });
    },
  });
}

export function useDeleteChore() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.deleteChore,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['chores'] });
      qc.invalidateQueries({ queryKey: ['calendarEvents'] });
    },
  });
}
