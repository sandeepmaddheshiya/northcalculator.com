/**
 * Plain reference table for calculator content (CalculatorContent.reference). Server component.
 * Numeric columns use tabular numerals and end alignment; the wrapper scrolls rather than the page
 * if a table is ever wider than the screen, and is focusable so keyboard users can scroll it.
 */
export function RefTable({
  caption,
  head,
  rows,
  numeric = [],
}: {
  caption: string;
  head: readonly string[];
  rows: readonly (readonly string[])[];
  /** Column indexes that hold numbers. */
  numeric?: readonly number[];
}) {
  const cell = (i: number) =>
    `border-b border-line px-3 py-1.5 ${numeric.includes(i) ? 'num text-end font-mono text-[15px]' : 'text-start'}`;
  return (
    <div className="my-4 overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full border-collapse text-[16px]">
        <caption className="mb-2 text-start text-sm text-muted">{caption}</caption>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={h} scope="col" className={`${cell(i)} font-semibold`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className={`${cell(i)} font-medium`}>
                    {c}
                  </th>
                ) : (
                  <td key={i} className={cell(i)}>
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
