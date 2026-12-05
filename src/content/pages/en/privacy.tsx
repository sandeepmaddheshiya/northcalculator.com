import { Link } from '@/i18n/navigation';
export default function Privacy() {
  return (
    <>
      <p>
        <strong>Short version:</strong> what you type into a calculator stays in your browser. We
        use Microsoft Clarity to see how people use the site, with calculator inputs and results
        hidden from it. We do not sell personal data.
      </p>
      <h2>Calculator inputs</h2>
      <p>
        All calculations run on your device. The numbers you enter, including salary, loan or health
        figures, are not sent to our servers or to anyone else.
      </p>
      <h2>Information stored on your device</h2>
      <p>
        Some things are kept in your browser’s local storage so the site can remember them. None of
        it is sent to us, and you can clear it at any time in your browser settings:
      </p>
      <ul>
        <li>your color theme;</li>
        <li>
          recent calculations, so you can reopen them from the History list on each calculator.
          Calculators that use personal figures, such as BMI, never keep history automatically;
        </li>
        <li>results you choose to save with the Save button.</li>
      </ul>
      <p>
        To work offline, the site also keeps copies of pages you have visited in your browser’s
        cache. These are the same public pages anyone can load and contain none of your inputs.
      </p>
      <h2>Shared links</h2>
      <p>
        When you copy a calculator link, the inputs are written into the address so the link reopens
        the same result. Anyone you send that link to can see those inputs, so only share links with
        values you are happy to share.
      </p>
      <h2>Exchange rates</h2>
      <p>
        The currency converter downloads published reference exchange rates from a public rate
        provider (ExchangeRate-API, or a backup copy of daily rates on the jsDelivr network if that
        is unavailable). The request contains no information about what you are converting.
      </p>
      <h2>Usage analytics (Microsoft Clarity)</h2>
      <p>
        We use Microsoft Clarity to understand how visitors use the site, for example which pages
        they open, where they click and how far they scroll, so we can fix confusing pages. Clarity
        collects this through a script from Microsoft and may record sessions of a visit. The
        calculator area and the search box are masked, so what you enter and the results you get are
        not sent to Clarity.
      </p>
      <p>
        Clarity can store an identifier in first-party cookies (<code>_clck</code> and{' '}
        <code>_clsk</code>) to link page views into one visit, and Microsoft may set its own
        cookies, such as <code>MUID</code>. Microsoft processes this data under the{' '}
        <a href="https://privacy.microsoft.com/privacystatement">Microsoft Privacy Statement</a>.
        You can block it by turning off cookies or using a content blocker; the calculators work the
        same either way.
      </p>
      <h2>Hosting and server logs</h2>
      <p>
        The site is served by Cloudflare. Like any web host, Cloudflare processes technical data
        such as IP addresses to deliver pages and protect the site from abuse, under its own privacy
        policy. We do not use those logs to profile visitors.
      </p>
      <h2>Your rights</h2>
      <p>
        We do not hold personal data about visitors ourselves. Usage data collected by Clarity is
        pseudonymous and is kept by Microsoft; we cannot link it to you by name. If you contact us,
        we use your message only to reply and delete it when it is no longer needed. You can ask
        about this at any time through the <Link href="/contact">contact page</Link>.
      </p>
      <h2>Changes</h2>
      <p>
        If this policy changes, the date at the top of this page will change and material changes
        will be described here.
      </p>
      <p>December 5, 2026: added Microsoft Clarity usage analytics.</p>
    </>
  );
}
