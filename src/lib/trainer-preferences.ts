import { z } from 'zod';

export const trainerPreferenceSchema = z.object({
  key: z.enum(['fyr_tension_pneumo_enabled', 'fyr_onboarding_seen', 'fr_weights']),
  value: z.string().max(8192),
}).superRefine((data, ctx) => {
  if (data.key !== 'fr_weights') {
    if (data.value !== '0' && data.value !== '1') ctx.addIssue({ code: 'custom', message: 'Invalid setting' });
    return;
  }
  try {
    const parsed: unknown = JSON.parse(data.value);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) ||
      !Object.values(parsed).every((weight) => weight === 1 || weight === 3)) {
      ctx.addIssue({ code: 'custom', message: 'Invalid weights' });
    }
  } catch { ctx.addIssue({ code: 'custom', message: 'Invalid weights' }); }
});
