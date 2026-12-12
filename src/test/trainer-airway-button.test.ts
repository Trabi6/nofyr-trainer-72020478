import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { describe, expect, it } from 'vitest';

const runtime = readFileSync('public/trainer/trainer.js', 'utf8');
function trainer(html: string) {
  const handler = html.match(/id="completeABtn"[^>]*onclick="([^"]+)"/)?.[1];
  if (!handler) throw new Error('Missing A completion handler');
  const context = vm.createContext({
    document: { getElementById: () => null },
    navigator: { userAgent: '', platform: '', maxTouchPoints: 0 },
    normalizeText: (text: string) => text.toLowerCase(),
    hasAny: (text: string, words: string[]) => words.some(word => text.includes(word)),
    recordAction: () => {}, addLog: () => {},
  });
  vm.runInContext(runtime.slice(0, runtime.indexOf('// Optionaler Toggle:')), context);
  vm.runInContext(runtime.slice(runtime.indexOf('function parseCirculationMetrics()'), runtime.indexOf('function extractSamplerPart(')), context);
  vm.runInContext(runtime.slice(runtime.indexOf('function detectClosedLayer('), runtime.indexOf('function triggerHandoverMode(')), context);
  vm.runInContext(`var mode='active', commPaused=false, rrCounting=false, waitingForRRCount=false,
    waitingForHRCount=false, isReanimation=false, cprPerformer='none', airwayBlocked=false,
    currentScenario={}, schemaDone={x:false,a:false,b:false,c:false,d:false,e:false}, replies=[];
    function updateSchemaPills(){} function speak(text,type){replies.push({text,type})}`, context);
  const run = (code: string) => vm.runInContext(code, context);
  return { run, click: () => run(handler) };
}

describe.each(['public/trainer/index.html', 'index.html'])('Manual A completion in %s', path => {
  const html = readFileSync(path, 'utf8');
  it('matches the spoken status change and Buddy confirmation exactly', () => {
    const button = trainer(html), voice = trainer(html);
    button.click(); voice.run("processCommand('A unter Kontrolle',1)");
    expect(button.run('schemaDone')).toEqual({x:false,a:true,b:false,c:false,d:false,e:false});
    expect(button.run('schemaDone')).toEqual(voice.run('schemaDone'));
    expect(button.run('replies')).toEqual(voice.run('replies'));
    expect(button.run('replies')).toEqual([{text:'Verstanden, A-Ebene unter Kontrolle, weiter zu B.',type:'buddy'}]);
  });
  it('retains the spoken airway-obstruction guard', () => {
    const button = trainer(html); button.run('airwayBlocked=true'); button.click();
    expect(button.run('schemaDone.a')).toBe(false);
    expect(button.run('replies')).toEqual([{text:'Stopp, die Atemwege sind noch verlegt! Sichere zuerst den Atemweg.',type:'alert'}]);
  });
  it.each(['idle','handover','debrief'])('does not change anything in %s mode', mode => {
    const button = trainer(html); button.run(`mode=${JSON.stringify(mode)}`); button.click();
    expect(button.run('schemaDone.a')).toBe(false); expect(button.run('replies')).toEqual([]);
  });
  it('respects the existing radio pause', () => {
    const button = trainer(html); button.run('commPaused=true'); button.click();
    expect(button.run('schemaDone.a')).toBe(false); expect(button.run('replies')).toEqual([]);
  });
});