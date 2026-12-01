import type { CalculatorContent } from '@/calculators/content-types';
import { Formula } from '@/components/calc/Formula';

const o = (r: { outputs: Record<string, unknown> }, k = 'eq') => r.outputs[k] as number;

export const content: CalculatorContent = {
  name: 'Geometric Distribution Calculator',
  promise: 'The chance that the first success comes on a given try.',
  title: 'Geometric Distribution Calculator: First Success Odds',
  description:
    'Find the probability that the first success takes exactly, at most or more than x trials, or comes after x failures, with the mean and standard deviation.',
  summary:
    'The geometric distribution answers how long you wait for a first success when every independent trial succeeds with the same probability p. The chance that it comes on trial x is p(1 − p)ˣ⁻¹, and the average wait is 1/p trials. Some books count the failures before the success instead, so pick the version your course uses.',
  synonyms: [
    'geometpdf calculator',
    'geometcdf calculator',
    'first success probability',
    'probability of first success on nth trial',
    'expected number of trials',
    'waiting time probability',
  ],
  ui: {
    count: 'What x counts',
    'count.trials': 'Trials',
    'count.failures': 'Failures',
    p: 'Probability of success p',
    'p.help': 'A decimal from 0 to 1: 2% is 0.02.',
    x: 'x',
    'x.trials': 'Trials up to and including the first success (x)',
    'x.failures': 'Failures before the first success (x)',
    'out.eq': 'P(X = x)',
    'out.le': 'P(X ≤ x), at most x',
    'out.lt': 'P(X < x), fewer than x',
    'out.ge': 'P(X ≥ x), at least x',
    'out.gt': 'P(X > x), more than x',
    'out.mean': 'Mean',
    'out.sd': 'Standard deviation',
    'explain.trials':
      'The first success comes on trial {x} with probability {eq}, and by trial {x} with probability {le}. On average it takes {m} trials.',
    'explain.failures':
      'The probability of exactly {x} failures first is {eq}, and of at most {x} is {le}. The average is {m} failures.',
    'step.pmf1': 'P(X = x) = p × (1 − p)ˣ⁻¹.',
    'step.pmf0': 'P(X = x) = p × (1 − p)ˣ.',
    'step.cdf': 'At most x: one minus the chance that every trial so far failed.',
    'step.mean1': 'Mean number of trials = 1 ÷ p.',
    'step.mean0': 'Mean number of failures = (1 − p) ÷ p.',
    'warn.p': 'The probability must be above 0 and at most 1.',
    'warn.x1': 'Counting trials, x must be 1 or more.',
    'warn.x0': 'Counting failures, x must be 0 or more.',
    rounding: 'Results are shown to 10 significant digits, and stay accurate when p is very small.',
  },
  HowItWorks: () => (
    <>
      <Formula label="Counting trials">{'P(X = x) = p (1 − p)ˣ⁻¹,  mean = 1 ÷ p'}</Formula>
      <Formula label="Counting failures">{'P(X = x) = p (1 − p)ˣ,  mean = (1 − p) ÷ p'}</Formula>
      <Formula label="Both">{'SD = √(1 − p) ÷ p'}</Formula>
      <p>
        The first success takes more than x trials only if all x trials fail, so P(X &gt; x) = (1 −
        p)ˣ when x counts trials. Trials must be independent, with two outcomes and the same p each
        time.
      </p>
    </>
  ),
  examples: [
    {
      id: 'defect',
      title: 'Components are defective 2% of the time: first defect on the 7th',
      body: (r, fmt) => (
        <p>
          P(X = 7) = 0.02 × 0.98⁶ = <strong>{fmt.sig(o(r), 3)}</strong>, and the mean is{' '}
          {fmt.sig(o(r, 'mean'))} components, as in OpenStax <em>Introductory Statistics</em>{' '}
          Example 4.20.
        </p>
      ),
    },
    {
      id: 'coin',
      title: 'A fair coin first lands tails on the 8th flip',
      body: (r, fmt) => (
        <p>
          P(X = 8) = 0.5 × 0.5⁷ = <strong>{fmt.sig(o(r), 3)}</strong>, as in Webb’s{' '}
          <em>Mostly Harmless Statistics</em>.
        </p>
      ),
    },
    {
      id: 'game',
      title: 'Five wins before the first loss, when you lose 65% of games',
      body: (r, fmt) => (
        <p>
          Here a loss is the “success”. P(X = 5 failures) = 0.65 × 0.35⁵ ={' '}
          <strong>{fmt.sig(o(r), 2)}</strong>, the same as a first loss on game 6 (Webb).
        </p>
      ),
    },
  ],
  Guidance: () => (
    <ul>
      <li>
        <strong>Check the convention:</strong> x trials is the same event as x − 1 failures, so the
        means differ by exactly one.
      </li>
      <li>
        <strong>No memory:</strong> after any run of failures, the chance of waiting x more trials
        is the same as at the start.
      </li>
      <li>
        <strong>“Success” just means the event you wait for:</strong> it can be a defect or a loss.
      </li>
    </ul>
  ),
  seeAlso: [
    { id: 'binomial', text: 'To count successes in a fixed number of trials, use the {link}.' },
  ],
  faqs: [
    {
      q: 'How do I calculate a geometric probability?',
      a: 'Multiply the chance of failing every earlier trial by the chance of success: P(X = x) = p(1 − p)ˣ⁻¹. With p = 0.02, the first success on trial 5 has probability 0.02 × 0.98⁴ = 0.0184.',
    },
    {
      q: 'What is the mean of a geometric distribution?',
      a: 'Counting trials, the mean is 1/p: with p = 0.02 you expect 50 trials. Counting only the failures before the success, it is (1 − p)/p, or 49. The standard deviation is √(1 − p)/p either way, about 49.5 here.',
    },
    {
      q: 'What is the difference between geometric and binomial?',
      a: 'The binomial distribution fixes the number of trials and counts the successes. The geometric distribution has no fixed number of trials; it counts how many you need to reach the first success. Both need independent trials with the same probability.',
    },
    {
      q: 'What does memoryless mean?',
      a: 'Past failures do not change the future. Given that you have already failed n times, the probability of needing more than m further trials is the same as needing more than m from the start: (1 − p)ᵐ.',
    },
  ],
  ogSample: (r, fmt) => `2% defects → first on the 7th: p = ${fmt.sig(o(r), 3)}`,
};
