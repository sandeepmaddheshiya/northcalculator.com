import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { makeFmt } from '@/calculators/fmt';
import { defaultValues } from '@/calculators/url-state';
import { compute } from './compute';
import { definition } from './definition';

const base = defaultValues(definition, '2026-12-01');
const solve = (inputs: Record<string, unknown>) =>
  compute({ ...base, ...inputs } as never, { today: '2026-12-01', fmt: makeFmt('en') });
type Out = Record<'eq' | 'le' | 'lt' | 'ge' | 'gt' | 'mean' | 'sd', number>;
const out = (p: number, x: number, count = 'trials') =>
  solve({ p, x, count }).outputs as unknown as Out;
const dp = (x: number, d: number) => Number(x.toFixed(d));

describe('geometric: references (OpenStax Introductory Statistics 2e §4.4)', () => {
  it('Ex 4.20: p = 0.02 → P(x = 7) = 0.0177, variance 2,450, SD 49.5, mean 50', () => {
    const o = out(0.02, 7);
    expect([dp(o.eq, 4), dp(o.sd ** 2, 6), dp(o.sd, 1), o.mean]).toEqual([0.0177, 2450, 49.5, 50]);
  });
  it('Ex 4.21: p = 0.015 → 0.0131, 0.0113, mean 66.67, SD 66.16', () => {
    const o = out(0.015, 10);
    expect([dp(o.eq, 4), dp(out(0.015, 20).eq, 4), dp(o.mean, 2), dp(o.sd, 2)]).toEqual([
      0.0131, 0.0113, 66.67, 66.16,
    ]);
  });
  it('Case II (failures): mean (1 − p)/p, one less than Case I', () =>
    expect(out(0.02, 6, 'failures').mean).toBeCloseTo(49, 9));
});

describe('geometric: references (Webb, Mostly Harmless Statistics §5.3)', () => {
  it('p = 0.65, x = 6 → 0.0034', () => expect(dp(out(0.65, 6).eq, 4)).toBe(0.0034));
  it('fair coin, x = 8 → 0.00391', () => expect(dp(out(0.5, 8).eq, 5)).toBe(0.00391));
  it('green eyes, p = 0.02, x = 5 → 0.0184', () => expect(dp(out(0.02, 5).eq, 4)).toBe(0.0184));
});

describe('geometric: references (Siegrist §11.3)', () => {
  it('P(N > n) = (1 − p)ⁿ', () => expect(out(0.3, 4).gt).toBeCloseTo(0.7 ** 4, 12));
  it('memoryless: P(N > n + m) = P(N > n) P(N > m)', () =>
    expect(out(0.3, 9).gt).toBeCloseTo(out(0.3, 5).gt * out(0.3, 4).gt, 12));
});

describe('geometric: behaviour', () => {
  it('p = 1 succeeds on the first trial', () =>
    expect(out(1, 1)).toEqual({ eq: 1, le: 1, lt: 0, ge: 1, gt: 0, mean: 1, sd: 0 }));
  it('explains invalid input', () => {
    expect(solve({ p: 0 }).warnings[0]?.key).toBe('warn.p');
    expect(solve({ p: 1.1 }).warnings[0]?.key).toBe('warn.p');
    expect(solve({ count: 'trials', x: 0 }).warnings[0]?.key).toBe('warn.x1');
    expect(solve({ count: 'failures', x: -1 }).warnings[0]?.key).toBe('warn.x0');
  });
  it('keeps digits for a tiny p', () => expect(out(1e-12, 1000).le).toBeCloseTo(1e-9, 18));
});

describe('geometric: properties', () => {
  const p = fc.double({ min: 0.001, max: 1, noNaN: true });
  it('tails add to one and the pmf sums to the cdf', () =>
    fc.assert(
      fc.property(p, fc.integer({ min: 1, max: 60 }), (pp, x) => {
        const o = out(pp, x);
        let sum = 0;
        for (let k = 1; k <= x; k++) sum += out(pp, k).eq;
        return (
          Math.abs(o.le + o.gt - 1) < 1e-9 &&
          Math.abs(o.lt + o.ge - 1) < 1e-9 &&
          Math.abs(sum - o.le) < 1e-9
        );
      }),
    ));
  it('x trials and x − 1 failures are the same event', () =>
    fc.assert(
      fc.property(p, fc.integer({ min: 1, max: 500 }), (pp, x) => {
        const { mean: m1, ...a } = out(pp, x);
        const { mean: m0, ...b } = out(pp, x - 1, 'failures');
        return JSON.stringify(a) === JSON.stringify(b) && Math.abs(m1 - m0 - 1) < 1e-9 * m1 + 1e-9;
      }),
    ));
});

describe('geometric: worked examples match the published prose', () => {
  it.each(definition.examples.map((e) => [e.id, e] as const))('%s', (_id, e) => {
    const o = solve(e.inputs).outputs;
    for (const [k, v] of Object.entries(e.expect)) expect(o[k]).toBe(v);
  });
});
