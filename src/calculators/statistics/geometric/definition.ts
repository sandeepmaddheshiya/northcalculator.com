import type { CalculatorDefinition } from '@/calculators/types';

export const definition: CalculatorDefinition = {
  id: 'geometric',
  slug: { en: 'geometric-distribution-calculator' },
  category: 'statistics',
  tags: [
    'geometric distribution',
    'first success',
    'geometpdf',
    'geometcdf',
    'number of trials',
    'discrete probability',
  ],
  difficulty: 'advanced',
  ymyl: false,
  schemaCategory: 'EducationalApplication',
  roundingKey: 'rounding',
  inputs: [
    {
      id: 'count',
      param: 'c',
      type: 'segmented',
      labelKey: 'count',
      default: 'trials',
      options: [
        { value: 'trials', labelKey: 'count.trials' },
        { value: 'failures', labelKey: 'count.failures' },
      ],
    },
    {
      id: 'p',
      param: 'p',
      type: 'number',
      labelKey: 'p',
      default: 0.02,
      min: 0,
      max: 1,
      helpKey: 'p.help',
    },
    {
      id: 'x',
      param: 'x',
      type: 'number',
      labelKey: 'x',
      labelBy: 'count',
      default: 7,
      min: 0,
      max: 1e9,
      integer: true,
    },
  ],
  outputs: [
    { id: 'eq', labelKey: 'out.eq', format: 'sig', decimals: 10, primary: true },
    { id: 'le', labelKey: 'out.le', format: 'sig', decimals: 10 },
    { id: 'lt', labelKey: 'out.lt', format: 'sig', decimals: 10 },
    { id: 'ge', labelKey: 'out.ge', format: 'sig', decimals: 10 },
    { id: 'gt', labelKey: 'out.gt', format: 'sig', decimals: 10 },
    { id: 'mean', labelKey: 'out.mean', format: 'sig', decimals: 8 },
    { id: 'sd', labelKey: 'out.sd', format: 'sig', decimals: 8 },
  ],
  sources: [
    {
      title: 'Introductory Statistics 2e, 4.4 Geometric Distribution',
      publisher: 'OpenStax, Rice University',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-4-geometric-distribution',
      accessed: '2026-12-01',
      locator:
        'Case I (trials): P = (1 − p)ˣ⁻¹p, μ = 1/p; Case II (failures): P = (1 − p)ˣp, μ = (1 − p)/p; σ = √((1/p)(1/p − 1)); Example 4.20: p = 0.02 → P(x = 7) 0.0177, variance 2,450, σ 49.5; Example 4.21: p = 0.015 → P(10) 0.0131, P(20) 0.0113, μ 66.67, σ 66.16',
    },
    {
      title: 'Mostly Harmless Statistics, 5.3 Geometric Distributions',
      publisher: 'Rachel Webb (LibreTexts Statistics, CC BY-SA 4.0)',
      url: 'https://stats.libretexts.org/Bookshelves/Introductory_Statistics/Mostly_Harmless_Statistics_(Webb)/05:_Discrete_Probability_Distributions/5.03:_Geometric_Distributions',
      accessed: '2026-12-01',
      locator:
        'P(X = x) = p·qˣ⁻¹, μ = 1/p, σ² = (1 − p)/p²; p = 0.65, x = 6 → 0.0034; coin, x = 8 → 0.00391; green eyes, p = 0.02, x = 5 → 0.0184',
    },
    {
      title:
        'Probability, Mathematical Statistics, and Stochastic Processes, 11.3 The Geometric Distribution',
      publisher: 'Kyle Siegrist (LibreTexts Statistics)',
      url: 'https://stats.libretexts.org/Bookshelves/Probability_Theory/Probability_Mathematical_Statistics_and_Stochastic_Processes_(Siegrist)/11:_Bernoulli_Trials/11.03:_The_Geometric_Distribution',
      accessed: '2026-12-01',
      locator:
        'P(N > n) = (1 − p)ⁿ, F(n) = 1 − (1 − p)ⁿ, E(N) = 1/p, var = (1 − p)/p²; memoryless: P(N > n + m | N > m) = P(N > n); M = N − 1: E(M) = (1 − p)/p',
    },
  ],
  review: { status: 'reviewed', reviewer: 'Sandeep Maddheshiya', date: '2026-12-01' },
  draftedWith: 'ai-assisted',
  version: '1.0.0',
  changelog: [{ version: '1.0.0', date: '2026-12-01', note: 'First published.' }],
  related: ['binomial', 'exponential', 'expected-value', 'poisson', 'sequence'],
  examples: [
    {
      id: 'defect',
      inputs: { count: 'trials', p: 0.02, x: 7 },
      expect: { eq: 0.0177168476173, mean: 50 },
    },
    { id: 'coin', inputs: { count: 'trials', p: 0.5, x: 8 }, expect: { eq: 0.00390625 } },
    { id: 'game', inputs: { count: 'failures', p: 0.65, x: 5 }, expect: { eq: 0.003413921875 } },
  ],
  locales: ['en'],
  contentUpdated: '2026-12-01',
};
