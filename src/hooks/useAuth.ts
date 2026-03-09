import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authService, LoginPayload, RegisterPayload } from '@/services/auth.service';
import { useAuth } from '@/store/auth.context';
import type { User } from '@/types';

export function useLogin() {
  const { setUser } = useAuth();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: LoginPayload) => authService.login(data),
    onSuccess: (res) => {
      // User info comes from a /auth/me endpoint or decoded from cookie on server
      // For now redirect; middleware will validate the cookie
      router.push('/dashboard');
    },
  });
}

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: RegisterPayload) => authService.register(data),
    onSuccess: () => router.push('/login'),
  });
}

export function useLogout() {
  const { clearAuth } = useAuth();
  const router = useRouter();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSettled: () => {
      clearAuth();
      qc.clear();
      router.push('/login');
    },
  });
}
