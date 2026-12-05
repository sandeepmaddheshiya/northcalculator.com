/** Single source of truth for site identity. Never hardcode the domain elsewhere. */
export const SITE = {
  name: 'NorthCalculator',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://northcalculator.com').replace(/\/$/, ''),
  operator: {
    name: 'Sandeep Maddheshiya',
    url: 'https://sandeepmaddheshiya.me',
  },
  /** Microsoft Clarity project (ADR-032); loaded on locale pages, never in embeds. */
  clarityId: 'zo31z3dbhh',
  /** Date the site's policies were last materially changed (ISO), unless listed below. */
  policiesUpdated: '2026-11-24',
  /** Pages changed since, by path, so one edit does not re-date the others. */
  pageUpdated: {
    '': '2026-12-01',
    '/about': '2026-12-05',
    '/editorial-policy': '2026-12-01',
    '/methodology': '2026-12-01',
    '/privacy': '2026-12-05',
  } as Record<string, string>,
} as const;

/** Last material change of a static page, for its visible date and the sitemap. */
export function pageUpdated(path: string): string {
  return SITE.pageUpdated[path] ?? SITE.policiesUpdated;
}

export function absoluteUrl(path: string): string {
  return `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;
}
