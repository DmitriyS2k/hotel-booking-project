import { useQuery } from '@tanstack/react-query';
import { fetchHomeImages } from './api';

export function useHomeImages() {
  return useQuery({
    queryKey: ['home-images'],
    queryFn: fetchHomeImages,
  });
}
