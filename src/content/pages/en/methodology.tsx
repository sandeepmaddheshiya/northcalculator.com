export default function Methodology() {
  return (
    <>
      <p>
        This page explains how NorthCalculator calculators are specified, tested and reviewed. A
        calculator’s own page gives the details that apply to it.
      </p>
      <h2>1. Formulas come from published sources</h2>
      <p>
        Each calculator lists its sources at the bottom of the page: standards bodies (such as NIST
        and the BIPM for units), government agencies (such as the CFPB), central banks, published
        studies (for example the Mifflin-St Jeor equation for resting energy) and textbooks. Each
        source carries the date it was accessed.
      </p>
      <h2>2. Calculations are tested automatically</h2>
      <p>
        The code that produces a result is a pure function: the same inputs always give the same
        outputs. Every calculator has its own automated tests, including comparisons with reference
        values such as published worked examples or defined conversion factors, and checks for
        invalid input. Key results of the worked examples on a page are tested as well. Tests can
        catch wrong results; they do not check every sentence on a page.
      </p>
      <h2>3. Numbers are handled carefully</h2>
      <ul>
        <li>
          Loan and savings schedules hold amounts as whole cents (or the currency’s smallest unit)
          and round each payment, as a lender would. Rates are ordinary floating-point numbers.
        </li>
        <li>
          Each calculator documents its rounding policy. Unless the page says otherwise,
          intermediate values are not rounded.
        </li>
        <li>
          Dates are calculated on calendar days, so time zones and daylight-saving changes cannot
          shift a result.
        </li>
        <li>
          Unit conversions use exact defined factors where they exist (for example, 1 inch = 25.4 mm
          exactly).
        </li>
      </ul>
      <h2>4. Review status is stated honestly</h2>
      <p>
        A page marked “Reviewed” has been checked by a named person on the date shown. A page marked
        “review pending” has passed its automated tests but has not yet been reviewed by a person.
        We never show a review date that did not happen.
      </p>
      <h2>5. Time-sensitive calculators</h2>
      <p>
        Calculators that depend on tax years, rates or published data state the period or date of
        the data they use. Our tools flag a calculator for another review twelve months after its
        last one.
      </p>
      <h2>6. Limits</h2>
      <p>
        Calculators give educational estimates based on the inputs and assumptions shown. They are
        not financial, medical, tax or legal advice, and they cannot account for circumstances they
        do not ask about.
      </p>
    </>
  );
}
