import { resolveLocale } from '@/i18n/server';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/layout/Container';
import { SearchTrigger } from '@/components/search/SearchTrigger';
import { searchLabels } from '@/i18n/labels';
import { CategoryGlyph } from '@/components/ui/CategoryGlyph';
import { Link } from '@/i18n/navigation';
import { buildMetadata } from '@/lib/seo/metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { graph, operator, organization, website } from '@/lib/seo/jsonld';
import { calculatorsFor, categoriesFor } from '@/calculators/registry';
import { loadContent } from '@/calculators/content-loader';
import { calculatorPath } from '@/calculators/paths';
import { START_HERE } from '@/content/linking';
import { runCalculator } from '@/calculators/run';

/** Worked samples under the universal input, computed at build time by each calculator. */
const SAMPLES = [
  { key: 'percentage', id: 'percentage', inputs: { mode: 'of', a: 15, b: 240 } },
  {
    key: 'oven',
    id: 'unit-converter',
    inputs: { q: 'temperature', v: 350, from: 'f', to: 'c' },
    digits: 5,
  },
  { key: 'mortgage', id: 'mortgage', inputs: { price: 400000, down: 20, rate: 6.5, years: 30 } },
  { key: 'bmi', id: 'bmi', inputs: { system: 'metric', cm: 175, kg: 82 } },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    ...buildMetadata({
      locale,
      path: '',
      title: t('homeTitle'),
      description: t('homeDescription'),
    }),
    title: { absolute: t('homeTitle') },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'home' });
  const tc = await getTranslations({ locale, namespace: 'categories' });
  const categories = categoriesFor(locale);
  const calcs = calculatorsFor(locale);
  const samples = (
    await Promise.all(
      SAMPLES.map(async (s) => ({
        key: s.key,
        run: await runCalculator(s.id, locale, s.inputs, {
          digits: 'digits' in s ? s.digits : undefined,
        }),
      })),
    )
  ).filter((s) => s.run !== null);
  const names: Record<string, string> = Object.fromEntries(
    await Promise.all(
      calcs.map(async (c) => [c.id, (await loadContent(c.id, locale))!.name] as const),
    ),
  );

  const start = START_HERE.flatMap((id) => calcs.filter((c) => c.id === id));
  const promises: Record<string, string> = Object.fromEntries(
    await Promise.all(
      start.map(async (c) => [c.id, (await loadContent(c.id, locale))!.promise] as const),
    ),
  );

  const principles = [
    ['liveTitle', 'liveBody'],
    ['citedTitle', 'citedBody'],
    ['privateTitle', 'privateBody'],
    ['shareTitle', 'shareBody'],
  ] as const;

  return (
    <main>
      <JsonLd json={graph(organization(), operator(), website(locale))} />
      <section className="border-b border-line">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-10 pt-12 pb-14 sm:pt-20 sm:pb-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-brand uppercase">
              {t('eyebrow')}
            </p>
            <h1 className="mt-4 max-w-[16ch] text-[clamp(2.25rem,1.5rem+3vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.025em]">
              {t('title')}
            </h1>
            <p className="mt-5 max-w-[52ch] text-lg text-muted">{t('lede')}</p>
            <div className="mt-8 max-w-xl">
              <SearchTrigger variant="hero" labels={await searchLabels(locale)} locale={locale} />
            </div>
            {samples.length > 0 && (
              <div className="mt-8 max-w-xl">
                <h2 className="font-mono text-xs tracking-[0.16em] text-subtle uppercase">
                  {t('tryTitle')}
                </h2>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {samples.map((s) => (
                    <li key={s.key}>
                      <Link
                        href={s.run!.href}
                        className="group flex items-baseline justify-between gap-4 py-2.5 hover:text-brand"
                      >
                        <span className="min-w-0 text-[15px] text-muted group-hover:text-brand">
                          {t(`try.${s.key}`)}
                        </span>
                        <span className="num shrink-0 font-mono text-[15px] font-medium">
                          {s.run!.value}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {/* Four verifiable principles, set as a numbered margin list rather than feature cards (BRIEF §7). */}
          <aside aria-label={t('principlesTitle')} className="self-end lg:ps-8">
            <ol className="relative space-y-6 border-s border-line ps-6">
              {principles.map(([title, body], i) => (
                <li key={title} className="relative">
                  <span className="num absolute -start-[2.15rem] top-0.5 flex size-5 items-center justify-center rounded-full border border-line bg-bg font-mono text-[10px] text-subtle">
                    {i + 1}
                  </span>
                  <h2 className="font-semibold">{t(`principles.${title}`)}</h2>
                  <p className="mt-1 text-[15px] text-muted">{t(`principles.${body}`)}</p>
                </li>
              ))}
            </ol>
          </aside>
        </Container>
      </section>

      <Container className="py-14">
        {start.length > 0 && (
          <section aria-labelledby="start" className="mb-14">
            <h2 id="start" className="text-2xl font-semibold">
              {t('startTitle')}
            </h2>
            <ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-5 sm:grid-cols-2">
              {start.map((c) => (
                <li key={c.id}>
                  <Link
                    href={calculatorPath(c, locale)}
                    className="text-lg font-semibold hover:text-brand"
                  >
                    {names[c.id]}
                  </Link>
                  <p className="text-muted">{promises[c.id]}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        {categories.length > 0 ? (
          <section aria-labelledby="browse">
            <h2 id="browse" className="text-2xl font-semibold">
              {t('categoriesTitle')}
            </h2>
            <div className="mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((c) => (
                <div key={c.key}>
                  <Link
                    href={`/${c.slug[locale]}`}
                    className="flex items-center gap-2 font-semibold hover:text-brand"
                  >
                    <CategoryGlyph category={c.key} />
                    {tc(c.key)}
                  </Link>
                  <ul className="mt-3 space-y-1.5 border-s border-line ps-4 text-[15px]">
                    {calcs
                      .filter((x) => x.category === c.key)
                      .map((x) => (
                        <li key={x.id}>
                          <Link
                            href={`/${c.slug[locale]}/${x.slug[locale]}`}
                            className="text-muted hover:text-text hover:underline"
                          >
                            {names[x.id]}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section aria-labelledby="coming" className="max-w-2xl">
            <h2 id="coming" className="text-xl font-semibold">
              {t('comingTitle')}
            </h2>
            <p className="mt-2 text-muted">{t('comingBody')}</p>
          </section>
        )}
      </Container>
    </main>
  );
}
