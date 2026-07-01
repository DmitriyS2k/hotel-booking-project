import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as apartmentApi from './api';

export const apartmentKeys = {
  all: ['apartments'],
  detail: (id) => ['apartments', 'detail', id],
  byUser: (userId) => ['apartments', 'user', userId],
};

export function useApartments() {
  return useQuery({
    queryKey: apartmentKeys.all,
    queryFn: apartmentApi.fetchApartments,
  });
}

export function useApartment(id) {
  return useQuery({
    queryKey: apartmentKeys.detail(id),
    queryFn: () => apartmentApi.fetchApartmentById(id),
    enabled: Boolean(id),
  });
}

export function useApartmentsByUser(userId) {
  return useQuery({
    queryKey: apartmentKeys.byUser(userId),
    queryFn: () => apartmentApi.fetchApartmentsByUserId(userId),
    enabled: Boolean(userId),
  });
}

export function useBookApartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: apartmentApi.bookApartment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: apartmentKeys.all });
    },
  });
}

export function useUnbookApartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: apartmentApi.unbookApartment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: apartmentKeys.all });
    },
  });
}
