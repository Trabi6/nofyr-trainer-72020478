import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { describe, expect, it } from 'vitest';

const runtime = readFileSync('public/trainer/trainer.js', 'utf8');
function trainer() {
  const context = vm.createContext({
    document: { getElementById: () => null }, navigator: { userAgent: '', platform: '', maxTouchPoints: 0 },
    mode: 'active', startTime: Date.now(), recordAction: () => {}, addLog: () => {}, speak: () => {},
    hasAny: (text: string, list: string[]) => list.some(word => text.includes(word)),
    normalizeText: (text: string) => text.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue'),
  });
  vm.runInContext(runtime.slice(0, runtime.indexOf('// Optionaler Toggle:')), context);
  return (code: string) => vm.runInContext(code, context);
}
const packing = `{type:'packing',tag:'Wundpacking'}`;
const dressing = `{type:'bleed',tag:'Druckverband'}`;
const tq = `{type:'tourniquet',tag:'Tourniquet'}`;

describe('v1.9.2 bleeding rules', () => {
  it('tracks a known untreated critical bleed as open', () => {
    const run = trainer(); run(`initScenarioBleeds({dispatch:'Starke Blutung am rechten Arm',x:''},Date.now())`);
    expect(run('activeBleeds.length')).toBe(1);
    expect(run('bleedIsControlled(activeBleeds[0])')).toBe(false);
  });
  it('does not invent a bleed from an explicitly negative finding', () => {
    const run = trainer(); run(`initScenarioBleeds({dispatch:'Keine offensichtliche aeussere Blutung erkennbar',x:''},Date.now())`);
    expect(run('activeBleeds.length')).toBe(0);
  });
  it('requires a location before marking treatment controlled', () => {
    const run = trainer(); run(`handleBleedDefinitiveTreatment(${dressing},'druckverband')`);
    expect(run('bleedIsControlled(activeBleeds[0])')).toBe(false);
    expect(run(`resolvePendingBleedLocation('am linken arm')`)).toBe(true);
    expect(run('bleedIsControlled(activeBleeds[0])')).toBe(true);
    expect(run('activeBleeds[0].locationText')).toContain('links');
  });
  it('keeps a wrong-side answer open until corrected', () => {
    const run = trainer(); run(`initScenarioBleeds({dispatch:'Starke Blutung am rechten Arm',x:''},Date.now()); handleBleedDefinitiveTreatment(${dressing},'druckverband am linken arm')`);
    expect(run('bleedIsControlled(activeBleeds[0])')).toBe(false);
    run(`resolvePendingBleedLocation('rechter arm')`);
    expect(run('bleedIsControlled(activeBleeds[0])')).toBe(true);
  });
  it('keeps neck packing open without explicit continued compression', () => {
    const run = trainer(); run(`handleBleedDefinitiveTreatment(${packing},'wundpacking am hals')`);
    expect(run('bleedIsControlled(activeBleeds[0])')).toBe(false);
    run(`confirmNeckCompressionContinuation('druck halten mit gegendruck')`);
    expect(run('bleedIsControlled(activeBleeds[0])')).toBe(true);
  });
  it('does not accept negated or unclear compression as confirmed', () => {
    const run = trainer();
    expect(run("isNeckCompressionContinuation('kein gegendruck')")).toBe(false);
    expect(run("isNeckCompressionContinuation('kompression weiter unklar')")).toBe(false);
    expect(run("isNeckCompressionContinuation('druck halten mit gegendruck')")).toBe(true);
  });
  it('rejects a neck tourniquet and retains the warning after correction', () => {
    const run = trainer(); run(`handleBleedDefinitiveTreatment(${tq},'tourniquet am hals')`);
    expect(run('bleedIsControlled(activeBleeds[0])')).toBe(false);
    run(`handleBleedDefinitiveTreatment(${packing},'wundpacking am hals mit gegendruck')`);
    expect(run('bleedIsControlled(activeBleeds[0])')).toBe(true);
    expect(run('buildBleedDebriefHtml(30)')).toContain('Tourniquet am Hals');
  });
  it('also rejects tourniquets in the groin/junctional region', () => {
    const run = trainer(); run(`handleBleedDefinitiveTreatment(${tq},'tourniquet an der leiste')`);
    expect(run('activeBleeds[0].bodyPart')).toBe('junktional');
    expect(run('bleedIsControlled(activeBleeds[0])')).toBe(false);
  });
  it('does not treat temporary manual pressure as definitive care', () => {
    const run = trainer(); run(`handleBleedDefinitiveTreatment({type:'manual_pressure',tag:'Manueller Druck'},'direkter druck am arm')`);
    expect(run('activeBleeds[0].toolUsed')).toBe('Manueller Druck');
    expect(run('bleedIsControlled(activeBleeds[0])')).toBe(false);
  });
  it('keeps separate regions separate when several bleeds are open', () => {
    const run = trainer(); run(`registerHiddenBleedFound('linker arm',2); registerHiddenBleedFound('rechtes bein',4); handleBleedDefinitiveTreatment(${dressing},'druckverband am linken arm')`);
    expect(run('activeBleeds.filter(bleedIsControlled).length')).toBe(1);
    expect(run('activeBleeds.filter(b => !bleedIsControlled(b)).length')).toBe(1);
  });
});
