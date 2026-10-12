import { describe, expect, test } from 'vitest';
import { fmt, tickStep, ticks, tracePolylines } from '../src/domain/graph';

describe('ticks', () => {
  test('whole-unit ticks for a small window, including 0', () => {
    expect(ticks(-3.5, 3.5)).toEqual([-3, -2, -1, 0, 1, 2, 3]);
    expect(ticks(-1, 5)).toEqual([-1, 0, 1, 2, 3, 4, 5]);
    expect(ticks(-8, 4)).toEqual([-8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4]);
  });
  test('fewer ticks when the axis is short on screen, so the labels stay legible', () => {
    expect(ticks(-1.5, 8.5, 135)).toEqual([0, 2, 4, 6, 8]);
    expect(ticks(-1.5, 8.5, 400)).toEqual([-1, 0, 1, 2, 3, 4, 5, 6, 7, 8]);
  });
  test('a coarser step when the window is wide', () => {
    expect(tickStep(20)).toBe(2);
    expect(ticks(-2, 18)).toEqual([-2, 0, 2, 4, 6, 8, 10, 12, 14, 16, 18]);
    expect(tickStep(100)).toBe(10);
  });
  test('finer ticks for a window narrower than a few units, free of floating-point noise', () => {
    expect(ticks(0, 0.3)).toEqual([0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3]);
  });
});

describe('tracePolylines', () => {
  test('a line inside the window is one polyline from edge to edge', () => {
    const [line, ...rest] = tracePolylines(x => x, [-1, 1], [-2, 2]);
    expect(rest).toEqual([]);
    expect(line[0]).toEqual([-1, -1]);
    expect(line[line.length - 1]).toEqual([1, 1]);
  });
  test('a curve that leaves the window is clipped at its edge', () => {
    const [line] = tracePolylines(x => 2 ** x, [-3, 3], [-1, 5]);
    const last = line[line.length - 1];
    expect(last[1]).toBeCloseTo(5, 6);
    expect(last[0]).toBeCloseTo(Math.log2(5), 2);
  });
  test('a vertex named as an extra x is sampled, so the corner is sharp', () => {
    const [line] = tracePolylines(x => Math.abs(x - 0.3333), [-1, 1], [-1, 2], [0.3333], 10);
    expect(line.some(([x, y]) => x === 0.3333 && y === 0)).toBe(true);
  });
  test('breaks at an asymptote instead of drawing a vertical line across the window', () => {
    const lines = tracePolylines(x => 1 / x, [-2, 2], [-5, 5]);
    expect(lines).toHaveLength(2);
    for (const l of lines) for (const [, y] of l) expect(Math.abs(y)).toBeLessThanOrEqual(5 + 1e-9);
  });
  test('breaks where the function is undefined', () => {
    const lines = tracePolylines(x => Math.sqrt(x), [-2, 4], [-1, 3]);
    expect(lines).toHaveLength(1);
    expect(lines[0][0][0]).toBeGreaterThanOrEqual(0);
  });
  test('a segment entirely above or below the window is dropped', () => {
    expect(tracePolylines(() => 10, [0, 1], [0, 5])).toEqual([]);
    expect(tracePolylines(() => -10, [0, 1], [0, 5])).toEqual([]);
  });
});

test('fmt writes numbers the way a student would', () => {
  expect(fmt(2.8284)).toBe('2.83');
  expect(fmt(3)).toBe('3');
  expect(fmt(-0.001)).toBe('0');
});
