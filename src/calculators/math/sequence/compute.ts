import type { ComputeFn, ComputeResult } from '@/calculators/types';
import { clean } from '@/engine/money';

/**
 * Arithmetic and geometric sequences (OpenStax College Algebra 2e §9.2–9.4; Intermediate Algebra
 * 2e §12.2–12.3): aₙ = a₁ + (n − 1)d, Sₙ = n(a₁ + aₙ)/2; aₙ = a₁rⁿ⁻¹, Sₙ = a₁(1 − rⁿ)/(1 − r),
 * S∞ = a₁/(1 − r) for |r| < 1. The first term and step may be given, or found from any two terms.
 */
export const ROWS = 20;

export function geometricSum(a1: number, r: number, n: number): number {
  if (r === 1) return a1 * n;
  // expm1/log1p keeps ratios close to 1 accurate, where 1 − rⁿ would lose digits.
  if (Math.abs(r - 1) < 0.1) return (a1 * Math.expm1(n * Math.log1p(r - 1))) / (r - 1);
  return (a1 * (1 - r ** n)) / (1 - r);
}

export const compute: ComputeFn = (inputs, { fmt }) => {
  const num = (k: string) => (typeof inputs[k] === 'number' ? (inputs[k] as number) : null);
  const none = (key?: string): ComputeResult => ({
    outputs: { term: null },
    steps: [],
    warnings: key ? [{ key, level: 'warn' }] : [],
  });
  const s = (x: number) => fmt.sig(clean(x), 8);
  const geo = inputs.kind === 'geometric';
  const nIn = num('n');
  if (nIn === null) return none();
  const n = Math.round(nIn);
  if (n < 1) return none('warn.n');
  const steps: ComputeResult['steps'] = [];
  const warnings: ComputeResult['warnings'] = [];
  let a1: number;
  let step: number;

  if (inputs.given === 'two') {
    const i0 = num('i');
    const j0 = num('j');
    const u = num('u');
    const v = num('v');
    if (i0 === null || j0 === null || u === null || v === null) return none();
    const i = Math.round(i0);
    const j = Math.round(j0);
    if (i < 1 || j < 1) return none('warn.n');
    if (i === j) return none('warn.same');
    const gap = j - i;
    if (geo) {
      if (u === 0 || v === 0) return none('warn.zero');
      const q = v / u;
      const even = gap % 2 === 0;
      if (q < 0 && even) return none('warn.noRatio');
      step = Math.sign(q) * Math.abs(q) ** (1 / gap);
      a1 = u / step ** (i - 1);
      if (even) warnings.push({ key: 'warn.twoRatios', level: 'info', values: { r: s(-step) } });
      steps.push({
        key: 'step.ratio',
        math: `r = (${s(v)} ÷ ${s(u)})^(1 ÷ ${gap < 0 ? `(${gap})` : gap}) = ${s(step)}`,
      });
    } else {
      step = (v - u) / gap;
      a1 = u - (i - 1) * step;
      steps.push({
        key: 'step.diff',
        math: `d = (${s(v)} − ${s(u)}) ÷ (${j} − ${i}) = ${s(step)}`,
      });
    }
    steps.push({ key: 'step.first', math: `a₁ = ${s(a1)}` });
  } else {
    const a = num('a1');
    const b = num('step');
    if (a === null || b === null) return none();
    a1 = a;
    step = b;
  }
  // Remove float noise from a ratio found by a root (e.g. 8^(1/3)) before raising it to a power.
  a1 = clean(a1);
  step = clean(step);

  const at = (k: number) => (geo ? a1 * step ** (k - 1) : a1 + (k - 1) * step);
  const sumTo = (k: number) => (geo ? geometricSum(a1, step, k) : (k * (a1 + at(k))) / 2);
  const term = at(n);
  const sum = sumTo(n);
  if (!Number.isFinite(term) || !Number.isFinite(sum)) return none('warn.big');
  const infinite = geo && Math.abs(step) < 1 ? a1 / (1 - step) : null;

  steps.push({
    key: geo ? 'step.geoTerm' : 'step.ariTerm',
    math: geo
      ? `a(${n}) = ${s(a1)} × (${s(step)})^${n - 1} = ${s(term)}`
      : `a(${n}) = ${s(a1)} + ${n - 1} × (${s(step)}) = ${s(term)}`,
  });
  steps.push({
    key: geo ? (step === 1 ? 'step.geoSumOne' : 'step.geoSum') : 'step.ariSum',
    math: geo
      ? step === 1
        ? `S(${n}) = ${n} × ${s(a1)} = ${s(sum)}`
        : `S(${n}) = ${s(a1)} × (1 − (${s(step)})^${n}) ÷ (1 − (${s(step)})) = ${s(sum)}`
      : `S(${n}) = ${n} × (${s(a1)} + (${s(term)})) ÷ 2 = ${s(sum)}`,
  });
  if (infinite !== null)
    steps.push({
      key: 'step.infinite',
      math: `S∞ = ${s(a1)} ÷ (1 − (${s(step)})) = ${s(infinite)}`,
    });

  const count = Math.min(n, ROWS);
  return {
    outputs: {
      term: clean(term),
      sum: clean(sum),
      infinite: infinite === null ? null : clean(infinite),
      first: a1,
      step,
    },
    explain: { key: 'explain', values: { n: fmt.int(n), t: s(term), s: s(sum) } },
    steps,
    table: {
      captionKey: 'table.caption',
      columns: [
        { key: 'table.n', format: 'integer' },
        { key: 'table.term', format: 'sig' },
        { key: 'table.sum', format: 'sig' },
      ],
      rows: Array.from({ length: count }, (_, k) => [
        k + 1,
        clean(at(k + 1), 8),
        clean(sumTo(k + 1), 8),
      ]),
    },
    warnings,
  };
};
