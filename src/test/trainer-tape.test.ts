import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const source = readFileSync('public/trainer/tape.js', 'utf8');
type Call = { name: string; args: unknown[] };
type MockContext = CanvasRenderingContext2D & { calls: Call[] };
const contexts = new WeakMap<HTMLCanvasElement, MockContext>();

function contextFor(canvas: HTMLCanvasElement): MockContext {
  const existing = contexts.get(canvas);
  if (existing) return existing;
  const calls: Call[] = [];
  const record = (name: string) => (...args: unknown[]) => { calls.push({ name, args }); };
  const context = {
    canvas,
    calls,
    fillStyle: '#ffffff',
    strokeStyle: '#111111',
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    font: '',
    textBaseline: 'alphabetic',
    fillRect: record('fillRect'),
    drawImage: record('drawImage'),
    beginPath: record('beginPath'),
    arc: record('arc'),
    fill: record('fill'),
    moveTo: record('moveTo'),
    lineTo: record('lineTo'),
    stroke: record('stroke'),
    fillText: record('fillText'),
  } as unknown as MockContext;
  contexts.set(canvas, context);
  return context;
}

function boot() {
  document.body.innerHTML = `
    <div class="btn-grid" id="mainControls"></div>
    <div id="handoverCard"><div id="handoverLiveText"></div></div>`;
  new Function('window', 'document', source)(window, document);
  document.dispatchEvent(new Event('DOMContentLoaded'));
}

function click(id: string) {
  const control = document.getElementById(id);
  if (!control) throw new Error(`Missing ${id}`);
  control.dispatchEvent(new MouseEvent('click', { bubbles: true }));
}

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(function (this: HTMLCanvasElement) {
    return contextFor(this);
  });
  boot();
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  document.body.innerHTML = '';
  document.head.querySelectorAll('#tapeStyles').forEach(style => style.remove());
});

describe('isolated white tape overlay', () => {
  it('offers six prelabelled sections with three independent lines each', () => {
    expect(document.querySelectorAll('#tapeBand .tape-section')).toHaveLength(6);
    expect(document.querySelectorAll('#tapeBand .tape-line')).toHaveLength(18);
    expect([...document.querySelectorAll('.tape-section-label')].map(node => node.textContent)).toEqual(['X', 'A', 'B', 'C', 'D', 'E']);
    click('tapeToggle');
    expect(document.getElementById('tapeOverlay')).not.toHaveAttribute('hidden');
    expect(document.getElementById('tapeToggle')).toHaveAttribute('aria-expanded', 'true');
  });

  it('copies the active freehand note into its compact preview on Done', () => {
    click('tapeToggle');
    click('tapeLineX1');
    const canvas = document.getElementById('tapeCanvasX1') as HTMLCanvasElement;
    canvas.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 20, clientY: 20 }));
    canvas.dispatchEvent(new MouseEvent('pointermove', { bubbles: true, clientX: 80, clientY: 60 }));
    canvas.dispatchEvent(new MouseEvent('pointerup', { bubbles: true, clientX: 80, clientY: 60 }));
    click('tapeDone');
    expect(document.getElementById('tapeEditor')).toHaveAttribute('hidden');
    expect(contextFor(canvas).calls.filter(call => call.name === 'stroke')).toHaveLength(1);
    const thumbnail = document.querySelector('#tapeLineX1 canvas') as HTMLCanvasElement;
    expect(contextFor(thumbnail).calls.some(call => call.name === 'drawImage' && call.args[0] === canvas)).toBe(true);
  });

  it('clears only the currently opened section', () => {
    click('tapeToggle');
    click('tapeLineX1');
    const xCanvas = document.getElementById('tapeCanvasX1') as HTMLCanvasElement;
    click('tapeStamp');
    click('tapeDone');
    click('tapeLineA1');
    const aCanvas = document.getElementById('tapeCanvasA1') as HTMLCanvasElement;
    click('tapeStamp');
    const xClears = contextFor(xCanvas).calls.filter(call => call.name === 'fillRect').length;
    click('tapeClear');
    expect(contextFor(xCanvas).calls.filter(call => call.name === 'fillRect')).toHaveLength(xClears);
    expect(contextFor(aCanvas).calls.filter(call => call.name === 'fillRect').length).toBeGreaterThan(1);
    expect(document.getElementById('tapeStatus')?.textContent).toBe('Nur A · Zeile 1 wurde geleert.');
  });

  it('appends local timestamps without clearing any ink', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 12, 13, 15));
    click('tapeToggle');
    click('tapeLineC1');
    const canvas = document.getElementById('tapeCanvasC1') as HTMLCanvasElement;
    canvas.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 20, clientY: 20 }));
    canvas.dispatchEvent(new MouseEvent('pointerup', { bubbles: true }));
    const before = contextFor(canvas).calls.length;
    click('tapeStamp');
    vi.setSystemTime(new Date(2026, 11, 12, 13, 20));
    click('tapeStamp');
    expect(document.getElementById('tapeEditorTimes')?.textContent).toBe('13:15 | 13:20');
    expect(contextFor(canvas).calls).toHaveLength(before);
    click('tapeDone');
    expect(document.querySelector('#tapeLineC1 .tape-line-times')?.textContent).toBe('13:15 | 13:20');
  });

  it('replaces only the selected timestamp without changing canvas strokes', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 12, 13, 15));
    click('tapeToggle');
    click('tapeLineX1');
    const canvas = document.getElementById('tapeCanvasX1') as HTMLCanvasElement;
    click('tapeStamp');
    vi.setSystemTime(new Date(2026, 11, 12, 13, 20));
    click('tapeStamp');
    (document.getElementById('tapeTimeChoice') as HTMLSelectElement).value = '0';
    const before = contextFor(canvas).calls.length;
    vi.setSystemTime(new Date(2026, 11, 12, 13, 25));
    click('tapeReplaceTime');
    expect(document.getElementById('tapeEditorTimes')?.textContent).toBe('13:25 | 13:20');
    expect(contextFor(canvas).calls).toHaveLength(before);
  });

  it('keeps notes and times in neighbouring lines when clearing one line', () => {
    click('tapeToggle');
    click('tapeLineX1');
    const canvas = document.getElementById('tapeCanvasX1') as HTMLCanvasElement;
    canvas.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 20, clientY: 20 }));
    canvas.dispatchEvent(new MouseEvent('pointerup', { bubbles: true }));
    click('tapeStamp');
    click('tapeDone');
    const times = document.querySelector('#tapeLineX1 .tape-line-times')?.textContent;
    const before = contextFor(canvas).calls.length;
    click('tapeLineX2');
    click('tapeStamp');
    click('tapeClear');
    expect(document.getElementById('tapeEditorTimes')?.textContent).toBe('Noch kein Zeitstempel');
    click('tapeDone');
    expect(document.querySelector('#tapeLineX1 .tape-line-times')?.textContent).toBe(times);
    expect(contextFor(canvas).calls).toHaveLength(before);
    expect(document.getElementById('tapeLineX1')).toHaveClass('tape-section-filled');
    expect(document.getElementById('tapeLineX2')).not.toHaveClass('tape-section-filled');
  });

  it('opens directly from RTW handover without calling trainer controls', () => {
    const processCommand = vi.fn();
    const speak = vi.fn();
    Object.assign(window, { processCommand, speak });
    click('handoverTapeBtn');
    expect(document.getElementById('tapeOverlay')).not.toHaveAttribute('hidden');
    expect(document.querySelector('.tape-atmist')?.textContent).toContain('ATMIST');
    expect(processCommand).not.toHaveBeenCalled();
    expect(speak).not.toHaveBeenCalled();
  });
});

describe.each(['public/trainer/index.html', 'index.html'])('tape integration in %s', path => {
  it('loads the standalone tape module', () => {
    expect(readFileSync(path, 'utf8')).toContain('<script src="tape.js"></script>');
  });
});
