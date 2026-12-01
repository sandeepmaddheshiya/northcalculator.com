import type { ComputeFn, ComputeResult } from '@/calculators/types';
import { clean } from '@/engine/money';

/**
 * Thermal radiation (OpenStax College Physics 2e §14.7; University Physics Vol. 2 §1.6 and Vol. 3
 * §6.1): emitted power σeAT⁴, net power lost σeA(T⁴ − Tₛ⁴) in surroundings at Tₛ, and Wien’s law
 * λ_max = b/T. σ and b are the exact CODATA 2022 values (NIST). Net is positive when the object
 * loses energy; the OpenStax examples use the opposite sign (energy gained).
 */
export const SIGMA = 5.670374419e-8;
export const WIEN = 2.897771955e-3;

export const compute: ComputeFn = (inputs, { fmt }) => {
  const num = (k: string) => (typeof inputs[k] === 'number' ? (inputs[k] as number) : null);
  const none = (key?: string): ComputeResult => ({
    outputs: { result: null },
    steps: [],
    warnings: key ? [{ key, level: 'warn' }] : [],
  });
  const s = (x: number) => fmt.sig(clean(x), 6);
  const celsius = inputs.tu !== 'K';
  const toK = (t: number) => (celsius ? t + 273.15 : t);
  const e = num('e');
  const area = num('area');
  const around = num('around');
  if (e === null || area === null || around === null) return none();
  if (!(e > 0 && e <= 1)) return none('warn.e');
  if (!(area > 0)) return none('warn.area');
  const Ts = toK(around);
  if (Ts < 0) return none('warn.t');
  const k = SIGMA * e * area;
  const absorbed = k * Ts ** 4;
  const steps: ComputeResult['steps'] = [];
  let T: number;
  let net: number;

  if (inputs.find === 'temp') {
    const p = num('power');
    if (p === null) return none();
    net = p;
    const t4 = p / k + Ts ** 4;
    if (!(t4 > 0)) return none('warn.power');
    T = t4 ** 0.25;
    steps.push({
      key: 'step.temp',
      math: `T = (${s(p)} ÷ (${s(SIGMA)} × ${s(e)} × ${s(area)}) + ${s(Ts)}⁴)^¼ = ${s(T)} K`,
    });
  } else {
    const t = num('t');
    if (t === null) return none();
    T = toK(t);
    if (T < 0) return none('warn.t');
    // (T² + Tₛ²)(T + Tₛ)(T − Tₛ) avoids subtracting two nearly equal fourth powers.
    net = k * (T * T + Ts * Ts) * (T + Ts) * (T - Ts);
    if (celsius) steps.push({ key: 'step.kelvin', math: `T = ${s(T)} K, Tₛ = ${s(Ts)} K` });
    steps.push({
      key: 'step.net',
      math: `P = ${s(SIGMA)} × ${s(e)} × ${s(area)} × (${s(T)}⁴ − ${s(Ts)}⁴) = ${s(net)} W`,
    });
  }
  const emitted = k * T ** 4;
  const peak = T > 0 ? (WIEN / T) * 1e6 : null;
  if (peak !== null)
    steps.push({ key: 'step.wien', math: `λ = ${s(WIEN)} ÷ ${s(T)} = ${s(peak)} µm` });

  const temp = inputs.find === 'temp';
  return {
    outputs: {
      result: clean(temp ? (celsius ? T - 273.15 : T) : net),
      emitted: clean(emitted),
      absorbed: clean(absorbed),
      flux: clean(emitted / area),
      kelvin: clean(T),
      peak: peak === null ? null : clean(peak),
    },
    explain: temp
      ? {
          key: 'explain.temp',
          values: { t: s(celsius ? T - 273.15 : T), u: celsius ? '°C' : 'K' },
        }
      : {
          key: net > 0 ? 'explain.loses' : net < 0 ? 'explain.gains' : 'explain.balance',
          values: { p: s(Math.abs(net)) },
        },
    steps,
    warnings: [],
  };
};
