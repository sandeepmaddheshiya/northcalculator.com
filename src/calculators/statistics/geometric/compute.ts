import type { ComputeFn, ComputeResult } from '@/calculators/types';
import { clean } from '@/engine/money';

/**
 * Geometric distribution (OpenStax Introductory Statistics 2e §4.4; Webb, Mostly Harmless
 * Statistics §5.3; Siegrist §11.3). Trials convention: P(X = x) = p(1 − p)ˣ⁻¹, x ≥ 1, mean 1/p.
 * Failures convention: P(X = x) = p(1 − p)ˣ, x ≥ 0, mean (1 − p)/p. SD √(1 − p)/p in both.
 * Lower tails use expm1/log1p so that a small p keeps its digits.
 */
export const compute: ComputeFn = (inputs, { fmt }) => {
  const num = (k: string) => (typeof inputs[k] === 'number' ? (inputs[k] as number) : null);
  const none = (key?: string): ComputeResult => ({
    outputs: { eq: null },
    steps: [],
    warnings: key ? [{ key, level: 'warn' }] : [],
  });
  const p = num('p');
  const x0 = num('x');
  if (p === null || x0 === null) return none();
  if (!(p > 0 && p <= 1)) return none('warn.p');
  const failures = inputs.count === 'failures';
  const x = Math.round(x0);
  if (x < (failures ? 0 : 1)) return none(failures ? 'warn.x0' : 'warn.x1');
  const k = failures ? x : x - 1; // failures before the first success
  const lnq = Math.log1p(-p); // −∞ when p = 1
  const qPow = (m: number) => (m === 0 ? 1 : Math.exp(m * lnq));
  const below = (m: number) => (m === 0 ? 0 : -Math.expm1(m * lnq));
  const eq = p * qPow(k);
  const le = below(k + 1);
  const mean = failures ? (1 - p) / p : 1 / p;
  const s = (v: number) => fmt.sig(clean(v), 6);

  return {
    outputs: {
      eq: clean(eq),
      le: clean(le),
      lt: clean(below(k)),
      ge: clean(qPow(k)),
      gt: clean(qPow(k + 1)),
      mean: clean(mean),
      sd: clean(Math.sqrt(1 - p) / p),
    },
    explain: {
      key: failures ? 'explain.failures' : 'explain.trials',
      values: { x: fmt.int(x), eq: s(eq), le: s(le), m: s(mean) },
    },
    steps: [
      {
        key: failures ? 'step.pmf0' : 'step.pmf1',
        math: `P(X = ${x}) = ${s(p)} × ${s(1 - p)}^${k} = ${s(eq)}`,
      },
      { key: 'step.cdf', math: `P(X ≤ ${x}) = 1 − ${s(1 - p)}^${k + 1} = ${s(le)}` },
      {
        key: failures ? 'step.mean0' : 'step.mean1',
        math: failures ? `μ = ${s(1 - p)} ÷ ${s(p)} = ${s(mean)}` : `μ = 1 ÷ ${s(p)} = ${s(mean)}`,
      },
    ],
    warnings: [],
  };
};
