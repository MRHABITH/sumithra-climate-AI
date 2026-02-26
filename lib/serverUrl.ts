import { headers } from 'next/headers';

export async function getBaseUrl() {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host');
  const proto = (h.get('x-forwarded-proto') ?? 'http').split(',')[0];
  if (!host) {
    return process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  }
  return `${proto}://${host}`;
}
