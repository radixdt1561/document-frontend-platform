import axios from 'axios';
import { assertApiUrl } from '@/utils/validateUrl';

const BASE_URL = assertApiUrl(process.env.NEXT_PUBLIC_API_URL);

const cache: Record<string, { token: string; exp: number }> = {};

export async function getCsrfToken(service: 'auth' | 'documents'): Promise<string> {
  const now = Date.now();
  if (cache[service] && now < cache[service].exp) return cache[service].token;

  const res = await axios.get(`${BASE_URL}/${service}/csrf-token`, { withCredentials: true });
  cache[service] = { token: res.data.csrfToken, exp: now + 5 * 60 * 1000 };
  return cache[service].token;
}
