import type { CalculatorContent } from '@/calculators/content-types';
import { Formula } from '@/components/calc/Formula';

const o = (r: { outputs: Record<string, unknown> }, k = 'term') => r.outputs[k] as number;

export const content: CalculatorContent = {
  name: 'Sequence Calculator',
  promise: 'The nth term and the sum of an arithmetic or geometric sequence.',
  title: 'Arithmetic and Geometric Sequence Calculator: nth Term',
  description:
    'Find any term and the sum of an arithmetic or geometric sequence from its first term and step, or from any two terms, plus the sum of an infinite series.',
  summary:
    'An arithmetic sequence adds the same difference each time; a geometric sequence multiplies by the same ratio. Enter the first term and the step, or any two terms you know, to get the nth term, the sum of the first n terms and a table of the sequence. A geometric series with a ratio between −1 and 1 also has an infinite sum.',
  synonyms: [
    'arithmetic sequence calculator',
    'geometric sequence calculator',
    'nth term calculator',
    'sum of series calculator',
    'common difference calculator',
    'infinite geometric series calculator',
  ],
  ui: {
    kind: 'Type of sequence',
    'kind.arithmetic': 'Arithmetic',
    'kind.geometric': 'Geometric',
    given: 'What you know',
    'given.first': 'The first term and the step',
    'given.two': 'Any two terms',
    a1: 'First term a₁',
    step: 'Step',
    'step.arithmetic': 'Common difference d',
    'step.geometric': 'Common ratio r',
    p1Row: 'One known term',
    p2Row: 'Another known term',
    index: 'Position',
    value: 'Value',
    n: 'Number of terms n',
    'out.term': 'The nth term',
    'out.sum': 'Sum of the first n terms',
    'out.infinite': 'Infinite sum S∞',
    'out.first': 'First term a₁',
    'out.step': 'Step',
    'out.step.arithmetic': 'Common difference d',
    'out.step.geometric': 'Common ratio r',
    explain: 'Term {n} is {t}, and the first {n} terms add up to {s}.',
    'step.diff': 'Difference: change in value ÷ change in position.',
    'step.ratio': 'Ratio: the root of the quotient of the two terms.',
    'step.first': 'Work back to the first term.',
    'step.ariTerm': 'aₙ = a₁ + (n − 1)d.',
    'step.ariSum': 'Sₙ = n(a₁ + aₙ) ÷ 2.',
    'step.geoTerm': 'aₙ = a₁ × rⁿ⁻¹.',
    'step.geoSum': 'Sₙ = a₁(1 − rⁿ) ÷ (1 − r).',
    'step.geoSumOne': 'With r = 1 every term is the same, so Sₙ = n × a₁.',
    'step.infinite': 'S∞ = a₁ ÷ (1 − r), because |r| is less than 1.',
    'table.caption': 'The sequence, up to 20 terms',
    'table.n': 'n',
    'table.term': 'Term',
    'table.sum': 'Running sum',
    'warn.n': 'Positions and the number of terms must be whole numbers of 1 or more.',
    'warn.same': 'Enter two terms at different positions.',
    'warn.zero': 'Terms of a geometric sequence used to find the ratio cannot be zero.',
    'warn.noRatio':
      'No real ratio fits: terms an even number of steps apart must have the same sign.',
    'warn.twoRatios': 'A ratio of {r} fits these two terms as well; the positive one is used.',
    'warn.big': 'The result is too large to show. Try fewer terms.',
    rounding: 'Results are rounded to 12 significant digits, and table entries to 8.',
  },
  HowItWorks: () => (
    <>
      <Formula label="Arithmetic">{'aₙ = a₁ + (n − 1)d\nSₙ = n(a₁ + aₙ) ÷ 2'}</Formula>
      <Formula label="Geometric">
        {'aₙ = a₁ rⁿ⁻¹\nSₙ = a₁(1 − rⁿ) ÷ (1 − r)\nS∞ = a₁ ÷ (1 − r)  if |r| < 1'}
      </Formula>
      <p>
        With two known terms, the calculator first finds the step: the change in value divided by
        the change in position for an arithmetic sequence, or a root of the quotient for a geometric
        one. It then works back to the first term.
      </p>
    </>
  ),
  examples: [
    {
      id: 'thirty',
      title: 'Thirty terms of 8, 13, 18, 23, …',
      body: (r, fmt) => (
        <p>
          a₃₀ = 8 + 29 × 5 = {fmt.sig(o(r))}, so the sum is 30 × (8 + 153) ÷ 2 ={' '}
          <strong>{fmt.sig(o(r, 'sum'))}</strong>, as in OpenStax <em>Intermediate Algebra</em>{' '}
          Example 12.18.
        </p>
      ),
    },
    {
      id: 'twoTerms',
      title: 'The 5th term is 19 and the 11th is 37',
      body: (r, fmt) => (
        <p>
          d = (37 − 19) ÷ (11 − 5) = {fmt.sig(o(r, 'step'))} and a₁ = {fmt.sig(o(r, 'first'))}, so
          the 20th term is <strong>{fmt.sig(o(r))}</strong>. The two terms come from Example 12.17.
        </p>
      ),
    },
    {
      id: 'infinite',
      title: 'The infinite series 54 + 18 + 6 + 2 + …',
      body: (r, fmt) => (
        <p>
          The ratio is 1/3, so S∞ = 54 ÷ (1 − 1/3) = <strong>{fmt.sig(o(r, 'infinite'))}</strong>{' '}
          (Example 12.27).
        </p>
      ),
    },
  ],
  Guidance: () => (
    <ul>
      <li>
        <strong>Which type is it?</strong> Subtract neighboring terms: a constant difference means
        arithmetic. Divide them: a constant ratio means geometric.
      </li>
      <li>
        <strong>Check the count:</strong> the nth term is n − 1 steps after the first, so the 30th
        term adds the difference 29 times.
      </li>
      <li>
        <strong>Ratios of 1 or more in size have no infinite sum:</strong> the terms do not shrink
        toward zero, so the total never settles.
      </li>
    </ul>
  ),
  seeAlso: [
    { id: 'compound-interest', text: 'For savings that grow by a fixed rate, use the {link}.' },
  ],
  faqs: [
    {
      q: 'How do I find the nth term of an arithmetic sequence?',
      a: 'Add the common difference n − 1 times to the first term: aₙ = a₁ + (n − 1)d. For a first term of 3 and a difference of 6, the fifteenth term is 3 + 14 × 6 = 87.',
    },
    {
      q: 'How do I find the nth term of a geometric sequence?',
      a: 'Multiply the first term by the ratio n − 1 times: aₙ = a₁rⁿ⁻¹. For 3, 6, 12, 24, … the ratio is 2, so the twelfth term is 3 × 2¹¹ = 6,144.',
    },
    {
      q: 'When does a geometric series have an infinite sum?',
      a: 'Only when the ratio is strictly between −1 and 1, so the terms shrink toward zero. The sum is then a₁ ÷ (1 − r). For 54 + 18 + 6 + …, that is 54 ÷ (1 − 1/3) = 81.',
    },
    {
      q: 'Can I find a sequence from two terms?',
      a: 'Yes. Two terms fix an arithmetic sequence completely. They also fix a geometric sequence when they are an odd number of steps apart. An even number of steps apart, a positive and a negative ratio both work, so the calculator uses the positive one and tells you about the other.',
    },
  ],
  ogSample: (r, fmt) => `8, 13, 18, … → 30 terms add up to ${fmt.sig(o(r, 'sum'))}`,
};
