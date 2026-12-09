import { describe, expect, it } from 'vitest';
import { trainerPreferenceSchema } from '@/lib/trainer-preferences';

describe('trainer persistence boundaries', () => {
  it('accepts the original on/off mode setting', () => {
    expect(trainerPreferenceSchema.safeParse({ key: 'fyr_tension_pneumo_enabled', value: '1' }).success).toBe(true);
    expect(trainerPreferenceSchema.safeParse({ key: 'fyr_tension_pneumo_enabled', value: 'true' }).success).toBe(false);
  });
  it('preserves the original normal and repeat-more-often weights', () => {
    expect(trainerPreferenceSchema.safeParse({ key: 'fr_weights', value: '{"acs":1,"pneumo":3}' }).success).toBe(true);
    expect(trainerPreferenceSchema.safeParse({ key: 'fr_weights', value: '{"acs":9}' }).success).toBe(false);
    expect(trainerPreferenceSchema.safeParse({ key: 'fr_weights', value: '[]' }).success).toBe(false);
  });
  it('rejects unsupported keys', () => {
    expect(trainerPreferenceSchema.safeParse({ key: 'role', value: '1' }).success).toBe(false);
  });
});
