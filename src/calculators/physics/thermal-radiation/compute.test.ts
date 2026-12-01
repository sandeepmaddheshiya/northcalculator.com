import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { makeFmt } from '@/calculators/fmt';
import { defaultValues } from '@/calculators/url-state';
import { compute, SIGMA, WIEN } from './compute';
import { definition } from './definition';

const base = defaultValues(definition, '2026-12-01');
const solve = (inputs: Record<string, unknown>) =>
  compute({ ...base, ...inputs } as never, { today: '2026-12-01', fmt: makeFmt('en') });
type Out = Record<'result' | 'emitted' | 'absorbed' | 'flux' | 'kelvin' | 'peak', number>;
const out = (inputs: Record<string, unknown>) => solve(inputs).outputs as unknown as Out;
const sig = (x: number, d: number) => Number(x.toPrecision(d));
const star = (t: number) => out({ e: 1, area: 1, tu: 'K', t, around: 0 });

describe('thermal-radiation: references (OpenStax College Physics 2e §14.7)', () => {
  it('Ex 14.9: skin at 306 K in a 295 K room, 1.50 m², e 0.97 → loses 99 W', () =>
    expect(sig(out({ tu: 'K', t: 306, around: 295 }).result, 2)).toBe(99));
  it('the same in °C (33.0 and 22.0) is also 99 W', () =>
    expect(sig(out({ tu: 'C', t: 33, around: 22 }).result, 2)).toBe(99));
  it('emission scales with the fourth power of T and with area and emissivity', () => {
    const b = out({ tu: 'K', t: 300, around: 0, e: 0.4, area: 2 }).result;
    expect(out({ tu: 'K', t: 600, around: 0, e: 0.4, area: 2 }).result / b).toBeCloseTo(16, 9);
    expect(out({ tu: 'K', t: 300, around: 0, e: 0.8, area: 6 }).result / b).toBeCloseTo(6, 9);
  });
});

describe('thermal-radiation: references (OpenStax University Physics Vol. 3 §6.1, NIST)', () => {
  it('Ex 6.2: white dwarf 2.5 × 10⁴ K → 2.2 × 10¹⁰ W/m²', () =>
    expect(sig(star(25000).flux, 2)).toBe(2.2e10));
  it('Ex 6.2: red giant 3.0 × 10³ K → 4.6 × 10⁶ W/m²', () =>
    expect(sig(star(3000).flux, 2)).toBe(4.6e6));
  it('Ex 6.2: the ratio is (25/3)⁴ ≈ 4820', () =>
    expect(sig(star(25000).flux / star(3000).flux, 3)).toBe(4820));
  it('Eq. 6.1: λ_max T = 2.898 × 10⁻³ m·K', () =>
    expect(sig(star(5000).peak * 1e-6 * 5000, 4)).toBe(2.898e-3));
  it('constants match CODATA 2022, and σ follows from h, c and k', () => {
    const h = 6.62607015e-34;
    const c = 299792458;
    const k = 1.380649e-23;
    expect([SIGMA, WIEN]).toEqual([5.670374419e-8, 2.897771955e-3]);
    expect((2 * Math.PI ** 5 * k ** 4) / (15 * h ** 3 * c ** 2) / SIGMA).toBeCloseTo(1, 9);
  });
});

describe('thermal-radiation: behaviour', () => {
  it('a colder object gains energy; equal temperatures balance', () => {
    expect(solve({ t: 10, around: 25 }).explain?.key).toBe('explain.gains');
    expect(solve({ t: 20, around: 20 })).toMatchObject({
      outputs: { result: 0 },
      explain: { key: 'explain.balance' },
    });
  });
  it('absolute zero emits nothing and has no peak', () =>
    expect(out({ tu: 'C', t: -273.15, around: 20 })).toMatchObject({ emitted: 0, peak: null }));
  it('explains invalid input', () => {
    expect(solve({ e: 0 }).warnings[0]?.key).toBe('warn.e');
    expect(solve({ e: 1.2 }).warnings[0]?.key).toBe('warn.e');
    expect(solve({ area: 0 }).warnings[0]?.key).toBe('warn.area');
    expect(solve({ tu: 'K', t: -5 }).warnings[0]?.key).toBe('warn.t');
    expect(solve({ find: 'temp', power: -1e6 }).warnings[0]?.key).toBe('warn.power');
  });
});

describe('thermal-radiation: properties', () => {
  it('solving for temperature inverts the net power', () =>
    fc.assert(
      fc.property(
        fc.double({ min: 0.05, max: 1, noNaN: true }),
        fc.double({ min: 0.01, max: 100, noNaN: true }),
        fc.double({ min: 200, max: 5000, noNaN: true }),
        fc.double({ min: 0, max: 400, noNaN: true }),
        (e, area, t, around) => {
          const power = out({ find: 'power', e, area, tu: 'K', t, around }).result;
          const back = out({ find: 'temp', e, area, tu: 'K', power, around }).result;
          return Math.abs(back / t - 1) < 1e-8;
        },
      ),
    ));
  it('net equals emitted minus absorbed', () =>
    fc.assert(
      fc.property(
        fc.double({ min: 1, max: 3000, noNaN: true }),
        fc.double({ min: 1, max: 3000, noNaN: true }),
        (t, around) => {
          const o = out({ tu: 'K', t, around });
          return Math.abs(o.result - (o.emitted - o.absorbed)) <= 1e-9 * (o.emitted + o.absorbed);
        },
      ),
    ));
});

describe('thermal-radiation: worked examples match the published prose', () => {
  it.each(definition.examples.map((e) => [e.id, e] as const))('%s', (_id, e) => {
    const o = solve(e.inputs).outputs;
    for (const [k, v] of Object.entries(e.expect)) expect(o[k]).toBe(v);
  });
});
