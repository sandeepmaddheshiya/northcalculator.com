import type { CalculatorDefinition } from '@/calculators/types';

const given = (v: string) => ({ input: 'given', in: [v] }) as const;
const index = (id: string, param: string, def: number, row: string) =>
  ({
    id,
    param,
    type: 'number',
    labelKey: 'index',
    default: def,
    min: 1,
    max: 1e6,
    integer: true,
    row: { id: row, legendKey: `${row}Row` },
    showIf: given('two'),
  }) as const;
const value = (id: string, param: string, def: number, row: string) =>
  ({
    id,
    param,
    type: 'number',
    labelKey: 'value',
    default: def,
    allowNegative: true,
    min: -1e15,
    max: 1e15,
    row: { id: row, legendKey: `${row}Row` },
    showIf: given('two'),
  }) as const;

export const definition: CalculatorDefinition = {
  id: 'sequence',
  slug: { en: 'sequence-calculator' },
  category: 'math',
  tags: [
    'arithmetic sequence',
    'geometric sequence',
    'nth term',
    'common difference',
    'common ratio',
    'sum of a series',
  ],
  difficulty: 'basic',
  ymyl: false,
  schemaCategory: 'EducationalApplication',
  roundingKey: 'rounding',
  inputs: [
    {
      id: 'kind',
      param: 'k',
      type: 'segmented',
      labelKey: 'kind',
      default: 'arithmetic',
      options: [
        { value: 'arithmetic', labelKey: 'kind.arithmetic' },
        { value: 'geometric', labelKey: 'kind.geometric' },
      ],
    },
    {
      id: 'given',
      param: 'g',
      type: 'select',
      labelKey: 'given',
      default: 'first',
      options: [
        { value: 'first', labelKey: 'given.first' },
        { value: 'two', labelKey: 'given.two' },
      ],
    },
    {
      id: 'a1',
      param: 'a',
      type: 'number',
      labelKey: 'a1',
      default: 8,
      allowNegative: true,
      min: -1e15,
      max: 1e15,
      showIf: given('first'),
    },
    {
      id: 'step',
      param: 'd',
      type: 'number',
      labelKey: 'step',
      labelBy: 'kind',
      default: 5,
      allowNegative: true,
      min: -1e15,
      max: 1e15,
      showIf: given('first'),
    },
    index('i', 'i', 5, 'p1'),
    value('u', 'u', 19, 'p1'),
    index('j', 'j', 11, 'p2'),
    value('v', 'v', 37, 'p2'),
    {
      id: 'n',
      param: 'n',
      type: 'number',
      labelKey: 'n',
      default: 30,
      min: 1,
      max: 1e6,
      integer: true,
    },
  ],
  outputs: [
    { id: 'term', labelKey: 'out.term', format: 'sig', decimals: 10, primary: true },
    { id: 'sum', labelKey: 'out.sum', format: 'sig', decimals: 12 },
    { id: 'infinite', labelKey: 'out.infinite', format: 'sig', decimals: 10 },
    { id: 'first', labelKey: 'out.first', format: 'sig', decimals: 10 },
    { id: 'step', labelKey: 'out.step', labelBy: 'kind', format: 'sig', decimals: 10 },
  ],
  sources: [
    {
      title: 'College Algebra 2e, 9.2 to 9.4 Arithmetic Sequences, Geometric Sequences, Series',
      publisher: 'OpenStax, Rice University',
      url: 'https://openstax.org/books/college-algebra-2e/pages/9-4-series-and-their-notations',
      accessed: '2026-12-01',
      locator:
        'Sₙ = n(a₁ + aₙ)/2, Sₙ = a₁(1 − rⁿ)/(1 − r), S = a₁/(1 − r); §9.2 Example 3: a₁ = 8, a₄ = 14 → d 2; §9.3 Example 4: a₁ = 3, a₄ = 24 → r 2; §9.4 Example 2: 185, −225, 138; Example 3: 11 miles; Example 4: 8 − 4 + 2 …, S₁₁ ≈ 5.336, and 378; Example 5: $26,750 at 1.016 → $138,099.03; Example 7: 248.6 + 99.44 + … → 414.3̄, 4374 with r = −1/3 → 3,280.5',
    },
    {
      title: 'Intermediate Algebra 2e, 12.2 Arithmetic Sequences and 12.3 Geometric Sequences',
      publisher: 'OpenStax, Rice University',
      url: 'https://openstax.org/books/intermediate-algebra-2e/pages/12-3-geometric-sequences-and-series',
      accessed: '2026-12-01',
      locator:
        'Example 12.15: a₁ 3, d 6 → a₁₅ 87; Example 12.16: a₇ = 10, d −2 → a₁₂ 0; Example 12.17: a₅ = 19, a₁₁ = 37; Example 12.18: 8, 13, 18, … → a₃₀ 153, S₃₀ 2,415; Example 12.23: 64, r ½ → a₁₄ 1/128; Example 12.24: 3, 6, 12, … → a₁₂ 6,144; Example 12.25: 7, 14, … → S₂₀ 7,340,025; Example 12.27: 54 + 18 + 6 + … → 81',
    },
  ],
  review: { status: 'reviewed', reviewer: 'Sandeep Maddheshiya', date: '2026-12-01' },
  draftedWith: 'ai-assisted',
  version: '1.0.0',
  changelog: [{ version: '1.0.0', date: '2026-12-01', note: 'First published.' }],
  related: ['compound-interest', 'exponent', 'lcm-gcf', 'average', 'linear-system'],
  examples: [
    {
      id: 'thirty',
      inputs: { kind: 'arithmetic', given: 'first', a1: 8, step: 5, n: 30 },
      expect: { term: 153, sum: 2415 },
    },
    {
      id: 'twoTerms',
      inputs: { kind: 'arithmetic', given: 'two', i: 5, u: 19, j: 11, v: 37, n: 20 },
      expect: { first: 7, step: 3, term: 64 },
    },
    {
      id: 'infinite',
      inputs: { kind: 'geometric', given: 'two', i: 1, u: 54, j: 2, v: 18, n: 6 },
      expect: { infinite: 81 },
    },
  ],
  locales: ['en'],
  contentUpdated: '2026-12-01',
};
