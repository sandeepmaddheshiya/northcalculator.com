import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { makeFmt } from '@/calculators/fmt';
import { defaultValues } from '@/calculators/url-state';
import { compute, geometricSum, ROWS } from './compute';
import { definition } from './definition';

const base = defaultValues(definition, '2026-12-01');
const solve = (inputs: Record<string, unknown>) =>
  compute({ ...base, ...inputs } as never, { today: '2026-12-01', fmt: makeFmt('en') });
type Out = Record<'term' | 'sum' | 'infinite' | 'first' | 'step', number>;
const ari = (a1: number, d: number, n: number) =>
  solve({ kind: 'arithmetic', given: 'first', a1, step: d, n }).outputs as unknown as Out;
const geo = (a1: number, r: number, n: number) =>
  solve({ kind: 'geometric', given: 'first', a1, step: r, n }).outputs as unknown as Out;
const two = (kind: string, i: number, u: number, j: number, v: number, n = 5) =>
  solve({ kind, given: 'two', i, u, j, v, n });

describe('sequence: references (OpenStax College Algebra 2e §9.2–9.4)', () => {
  it('§9.2 Ex 3: a₁ = 8, a₄ = 14 → d = 2, a₅ = 16', () =>
    expect(two('arithmetic', 1, 8, 4, 14).outputs).toMatchObject({ step: 2, term: 16 }));
  it('§9.3 Ex 4: a₁ = 3, a₄ = 24 → r = 2, a₂ = 6', () =>
    expect(two('geometric', 1, 3, 4, 24, 2).outputs).toMatchObject({ step: 2, term: 6 }));
  it('§9.4 Ex 2: sums 185, −225 and 138', () =>
    expect([ari(5, 3, 10).sum, ari(20, -5, 15).sum, ari(-5, 3, 12).sum]).toEqual([185, -225, 138]));
  it('§9.4 Ex 3: half a mile plus a quarter each week → 11 miles in 8 weeks', () =>
    expect(ari(0.5, 0.25, 8).sum).toBe(11));
  it('§9.4 Ex 4: S₁₁ ≈ 5.336 and S₆ = 378', () => {
    expect(Number(geo(8, -0.5, 11).sum.toFixed(3))).toBe(5.336);
    expect(geo(6, 2, 6).sum).toBe(378);
  });
  it('§9.4 Ex 5: $26,750 with 1.6% raises → $138,099.03 in 5 years', () =>
    expect(Number(geo(26750, 1.016, 5).sum.toFixed(2))).toBe(138099.03));
  it('§9.4 Ex 7: infinite sums 414.3̄ and 3,280.5; none when r > 1', () => {
    expect(geo(248.6, 0.4, 3).infinite).toBeCloseTo(414 + 1 / 3, 8);
    expect(two('geometric', 1, 4374, 2, -1458).outputs.infinite).toBe(3280.5);
    expect(geo(4 / 27, 4 / 3, 3).infinite).toBeNull();
  });
});

describe('sequence: references (OpenStax Intermediate Algebra 2e §12.2–12.3)', () => {
  it('Ex 12.15 and 12.16: a₁₅ = 87; a₁ = 22 gives a₁₂ = 0', () =>
    expect([ari(3, 6, 15).term, ari(22, -2, 12).term]).toEqual([87, 0]));
  it('Ex 12.18: 8, 13, 18, … → a₃₀ = 153, S₃₀ = 2,415', () =>
    expect(ari(8, 5, 30)).toMatchObject({ term: 153, sum: 2415 }));
  it('Ex 12.23–12.25: a₁₄ = 1/128, a₁₂ = 6,144, S₂₀ = 7,340,025', () =>
    expect([geo(64, 0.5, 14).term, geo(3, 2, 12).term, geo(7, 2, 20).sum]).toEqual([
      1 / 128,
      6144,
      7340025,
    ]));
  it('Ex 12.27 and 12.29: 54 + 18 + 6 + … = 81; $1,000 at 80% → $5,000', () => {
    expect(two('geometric', 1, 54, 2, 18).outputs.infinite).toBe(81);
    expect(geo(1000, 0.8, 3).infinite).toBe(5000);
  });
});

describe('sequence: behaviour', () => {
  it('two terms an even gap apart allow two ratios; opposite signs allow none', () => {
    expect(two('geometric', 1, 3, 3, 12).warnings[0]).toMatchObject({ key: 'warn.twoRatios' });
    expect(two('geometric', 1, 3, 3, -12).warnings[0]?.key).toBe('warn.noRatio');
  });
  it('explains invalid input', () => {
    expect(two('arithmetic', 4, 1, 4, 2).warnings[0]?.key).toBe('warn.same');
    expect(two('geometric', 1, 0, 2, 3).warnings[0]?.key).toBe('warn.zero');
    expect(
      solve({ kind: 'geometric', given: 'first', a1: 1, step: 10, n: 1000 }).warnings[0]?.key,
    ).toBe('warn.big');
  });
  it('a ratio of 1 is constant and has no infinite sum', () =>
    expect(geo(4, 1, 25)).toMatchObject({ term: 4, sum: 100, infinite: null }));
  it('the table stops at the row limit', () =>
    expect(solve({ n: 500 }).table!.rows).toHaveLength(ROWS));
});

describe('sequence: properties', () => {
  it('the closed-form sums match adding the terms', () =>
    fc.assert(
      fc.property(
        fc.double({ min: -100, max: 100, noNaN: true }),
        fc.double({ min: -1.5, max: 1.5, noNaN: true }),
        fc.integer({ min: 1, max: 40 }),
        (a1, q, n) => {
          let g = 0;
          let scale = 0;
          let t = a1;
          for (let k = 0; k < n; k++) {
            g += t;
            scale += Math.abs(t);
            t *= q;
          }
          return Math.abs(geometricSum(a1, q, n) - g) <= 1e-9 * (scale + 1e-12);
        },
      ),
    ));
  it('the two-terms mode recovers an integer arithmetic sequence', () =>
    fc.assert(
      fc.property(
        fc.integer({ min: -500, max: 500 }),
        fc.integer({ min: -50, max: 50 }),
        fc.integer({ min: 1, max: 20 }),
        fc.integer({ min: 21, max: 40 }),
        (a1, d, i, j) => {
          const o = two('arithmetic', i, a1 + (i - 1) * d, j, a1 + (j - 1) * d).outputs;
          return (
            Math.abs((o.first as number) - a1) < 1e-9 && Math.abs((o.step as number) - d) < 1e-9
          );
        },
      ),
    ));
});

describe('sequence: worked examples match the published prose', () => {
  it.each(definition.examples.map((e) => [e.id, e] as const))('%s', (_id, e) => {
    const o = solve(e.inputs).outputs;
    for (const [k, v] of Object.entries(e.expect)) expect(o[k]).toBe(v);
  });
});
