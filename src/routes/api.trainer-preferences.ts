import { createFileRoute } from '@tanstack/react-router';
import { trainerPreferenceSchema } from '@/lib/trainer-preferences';

const headers = { 'Cache-Control': 'private, no-store' };
export const Route = createFileRoute('/api/trainer-preferences')({
  server: { handlers: {
    GET: async () => {
      try {
        const { trainerDevice, preferenceRpc } = await import('@/lib/trainer-preferences.server');
        const token = trainerDevice(true)!;
        const data = await preferenceRpc('read_trainer_preferences', { device_token: token });
        return Response.json(data, { headers });
      } catch { return Response.json({ error: 'Storage unavailable' }, { status: 503, headers }); }
    },
    POST: async ({ request }) => {
      if (request.headers.get('sec-fetch-site') === 'cross-site' ||
          !request.headers.get('content-type')?.startsWith('application/json')) {
        return new Response('Forbidden', { status: 403, headers });
      }
      const parsed = trainerPreferenceSchema.safeParse(await request.json().catch(() => null));
      if (!parsed.success) return new Response('Invalid preference', { status: 400, headers });
      try {
        const { trainerDevice, preferenceRpc } = await import('@/lib/trainer-preferences.server');
        const token = trainerDevice(false);
        if (!token) return new Response('Device session required', { status: 401, headers });
        await preferenceRpc('write_trainer_preference', {
          device_token: token, preference_key: parsed.data.key, preference_value: parsed.data.value,
        });
        return Response.json({ saved: true }, { headers });
      } catch { return Response.json({ error: 'Storage unavailable' }, { status: 503, headers }); }
    },
  } },
});
