import { getCookie, setCookie } from '@tanstack/react-start/server';

export function trainerDevice(create: boolean): string | undefined {
  const existing = getCookie('nofyr-device');
  if (existing && /^[0-9a-f-]{72}$/.test(existing)) return existing;
  if (!create) return undefined;
  const token = crypto.randomUUID() + crypto.randomUUID();
  setCookie('nofyr-device', token, {
    httpOnly: true, secure: true, sameSite: 'none', path: '/', maxAge: 60 * 60 * 24 * 365,
  });
  return token;
}

export async function preferenceRpc(name: string, args: Record<string, string>) {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!url || !key) throw new Error('Trainer storage is unavailable');
  const headers = new Headers({ apikey: key, 'Content-Type': 'application/json' });
  if (!key.startsWith('sb_')) headers.set('Authorization', `Bearer ${key}`);
  const response = await fetch(`${url}/rest/v1/rpc/${name}`, {
    method: 'POST', headers, body: JSON.stringify(args),
  });
  if (!response.ok) throw new Error('Trainer storage request failed');
  return response.status === 204 ? null : response.json();
}
