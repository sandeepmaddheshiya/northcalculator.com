import { Link } from '@/i18n/navigation';
import { SITE } from '@/lib/site';

export default function EditorialPolicy() {
  return (
    <>
      <h2>What every page must contain</h2>
      <p>
        A calculator page is published only with: the working calculator, a short direct answer to
        what it computes, the formula with every variable defined, at least two worked examples with
        real numbers, practical guidance including when not to use it, questions people actually
        ask, and cited sources.
      </p>
      <h2>Writing standards</h2>
      <ul>
        <li>Plain, precise language. Specific numbers instead of vague adjectives.</li>
        <li>No filler, no keyword stuffing, and an automated check for near-duplicate text.</li>
        <li>Health pages explain the main limits of the formulas they use.</li>
        <li>
          Finance pages state what is excluded (fees, taxes, rate changes) and never recommend
          specific products.
        </li>
      </ul>
      <h2>Use of AI tools</h2>
      <p>
        AI tools help write this site’s explanations, its code and its tests, including the
        calculators themselves. Pages are published after automated checks and before a person has
        reviewed them, and they say “review pending” until that happens. When a person has reviewed
        a page, it names the reviewer and the date. No AI model runs when you use a calculator:
        results come from fixed, tested code in your browser.
      </p>
      <h2>Independence</h2>
      <p>
        NorthCalculator has no advertisers or affiliate partners today. If advertising is added in
        future it will be clearly labelled, it will never appear above or inside a calculator, and
        it will never influence results or content.
      </p>
      <h2>Corrections</h2>
      <p>
        If you find an error, please report it through the <Link href="/contact">contact page</Link>
        . When an error that affects a result or a stated fact is confirmed, we fix it, increase the
        calculator’s version number and record the change with its date in the changelog on that
        page.
      </p>
      <h2>Responsibility</h2>
      <p>
        Content is the responsibility of the operator,{' '}
        <a href={SITE.operator.url} rel="author">
          {SITE.operator.name}
        </a>
        .
      </p>
    </>
  );
}
