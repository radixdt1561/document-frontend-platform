import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { useAuth } from '@/store/auth.context';
import type { User } from '@/types';

export function useMe() {
  const { setUser } = useAuth();
  return useQuery({
    queryKey: ['me'],
    queryFn: () =>
      api.get<User>('/auth/me').then((r) => {
        setUser(r.data);
        return r.data;
      }),
    staleTime: Infinity,
    retry: false,
  });
}
