/**
 * Decimal expansion of n/d (n ≥ 0, d > 0) by long division, for the reference table. Terminating
 * decimals are exact; recurring ones are cut (not rounded) after `digits` places and end in "…".
 */
export function decimalExpansion(n: number, d: number, digits = 4): string {
  let r = n % d;
  let out = `${Math.floor(n / d)}`;
  if (r === 0) return out;
  out += '.';
  for (let i = 0; i < digits; i++) {
    r *= 10;
    out += Math.floor(r / d);
    r %= d;
    if (r === 0) return out;
  }
  return `${out}…`;
}
