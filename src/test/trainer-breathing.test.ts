import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { describe, expect, it } from 'vitest';
const runtime = readFileSync('public/trainer/trainer.js', 'utf8');
function trainer() {
  const elements = new Map<string, {textContent: string; style: Record<string,string>; classList: {add: () => void; remove: () => void}}>();
  const context = vm.createContext({
    document: { getElementById: (id: string) => { if (!elements.has(id)) elements.set(id, {textContent:'',style:{},classList:{add(){},remove(){}}}); return elements.get(id); } },
    navigator: {userAgent:'',platform:'',maxTouchPoints:0},
    setInterval: (fn: () => void) => { context['tick'] = fn; return 1; }, clearInterval: () => {},
    requestAnimationFrame: () => 1, cancelAnimationFrame: () => {},
    normalizeText: (text: string) => text.toLowerCase().replace(/ä/g,'ae').replace(/ü/g,'ue').replace(/ö/g,'oe'),
    hasAny: (text: string, list: string[]) => list.some(word => text.includes(word)),
    recordAction: () => {}, addLog: () => {}, speak: () => {},
  });
  vm.runInContext(runtime.slice(0, runtime.indexOf('// Optionaler Toggle:')), context);
  vm.runInContext(runtime.slice(runtime.indexOf('function parseCirculationMetrics()'), runtime.indexOf('function extractSamplerPart(')), context);
  vm.runInContext(runtime.slice(runtime.indexOf('// B-only counting state;'), runtime.indexOf('function playPulseAudio(')), context);
  vm.runInContext(runtime.slice(runtime.indexOf('function processCommand('), runtime.indexOf('function triggerHandoverMode(')), context);
  vm.runInContext(`var mode='active', currentScenario={rr:24,rr_worse:30}, isWorse=false, isReanimation=false,
    airwayBlocked=false, waitingForRRCount=false,waitingForHRCount=false,expectedRR=16,isSpeaking=false,
    cprPerformer='none',audioCtx=null; var replies=[]; speak=function(t){replies.push(t)};
    function unlockAudioContext(){throw new Error('no audio in unit test')}`, context);
  return (code: string) => vm.runInContext(code, context);
}
describe('B breathing count', () => {
  it('starts freely without taking over global speech state', () => {
    const run=trainer();run(`processCommand('Ich zähle die Atmung aus',1)`);
    expect(run('rrCounting')).toBe(true); expect(run('rrDeadline')).toBe(0);expect(run('isSpeaking')).toBe(false);
  });
  it.each([
    ['Ich habe 28 gezählt', 28],
    ['Ich habe 28 Atemzüge pro Minute gezählt', 28],
    ['Atemfrequenz 24', 24],
  ])('prioritizes active-count completion %s without restarting', (command, value) => {
    const run=trainer();run(`processCommand('Ich zähle die Atmung aus',1)`);
    const startedAt=run('rrStartedAt');
    run(`playBreathingAudio=function(){throw new Error('unexpected restart')};processCommand(${JSON.stringify(command)},1)`);
    expect(run('rrCounting')).toBe(false);expect(run('countedRR')).toBe(value);expect(run('rrStartedAt')).toBe(startedAt);
  });
  it.each(['Ich habe gezählt','Ich habe fertig gezählt'])('stops on %s without inventing a result', command => {
    const run=trainer();run(`playBreathingAudio(24,'normal');processCommand(${JSON.stringify(command)},1)`);
    expect(run('rrCounting')).toBe(false);expect(run('rrTick')).toBe(null);expect(run('rrAnimation')).toBe(null);expect(run('countedRR')).toBe(null);
  });
  it.each([['Ich habe 28 gezählt',28],['Atemfrequenz 24',24]])('immediately records %s', (command,value) => {
    const run=trainer();run(`playBreathingAudio(24,'normal');processCommand(${JSON.stringify(command)},1)`);
    expect(run('countedRR')).toBe(value);expect(run('rrCounting')).toBe(false);expect(run('waitingForRRCount')).toBe(false);
  });
  it('accepts the frequency after button stop', () => {
    const run=trainer();run(`playBreathingAudio(24,'normal');stopBreathingCount();processCommand('Atemfrequenz 24',1)`);
    expect(run('countedRR')).toBe(24);
  });
  it.each([10,15,30])('stops the chosen %s second window', seconds => {
    const run=trainer();run(`playBreathingAudio(24,'normal');setBreathingCountDuration(${seconds})`);
    expect(run('rrDeadline-Date.now()')).toBeGreaterThan(seconds*1000-100);
    run('rrDeadline=Date.now()-1;tick()');expect(run('rrCounting')).toBe(false);
  });
  it('does not interpret freely spoken time durations as a counted frequency', () => {
    const run=trainer();run(`playBreathingAudio(24,'normal');processCommand('Ich zähle die Atmung die nächsten 15 Sekunden',1)`);
    expect(run('rrDeadline')).toBe(0);expect(run('countedRR')).toBe(null);expect(run('rrCounting')).toBe(true);
  });
  it('uses rr_worse but keeps ordinary deterioration breathing', () => {
    const run=trainer();run(`isWorse=true;currentScenario.b_worse='SpO2 85 Prozent'`);
    expect(run('getCountingRR()')).toBe(30);
  });
  it.each([`currentScenario.reanimation=true`,`isWorse=true;currentScenario.b_worse='Anhaltender Atemstillstand'`,`isWorse=true;currentScenario.rr_worse=0`])('does not simulate regular breaths during arrest: %s', setup => {
    const run=trainer();run(setup);expect(run('getCountingRR()')).toBe(0);run(`playBreathingAudio(getCountingRR(),'normal')`);expect(run('rrSource')).toBe(null);
  });
  it('cleans up local resources when leaving active training', () => {
    const run=trainer();run(`playBreathingAudio(24,'normal');mode='handover';tick()`);
    expect(run('rrCounting')).toBe(false);expect(run('waitingForRRCount')).toBe(false);
  });
});
