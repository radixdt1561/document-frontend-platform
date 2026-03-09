import { AxiosError } from 'axios';

export const getApiError = (err: unknown, fallback = 'Something went wrong'): string => {
  if (err instanceof AxiosError) return err.response?.data?.message ?? fallback;
  return fallback;
};
