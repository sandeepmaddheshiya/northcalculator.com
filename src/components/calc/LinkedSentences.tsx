import { getModule } from '@/calculators/registry';
import { calculatorPath } from '@/calculators/paths';
import { loadContent } from '@/calculators/content-loader';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/locales';

/** A list of sentences, each with one {link} to a calculator by id (ADR-031). Server component. */
export async function LinkedSentences({
  items,
  locale,
}: {
  items: readonly { id: string; text: string }[];
  locale: Locale;
}) {
  const rows = await Promise.all(
    items.map(async (item) => {
      const mod = getModule(item.id);
      const content =
        mod && mod.definition.locales.includes(locale) ? await loadContent(item.id, locale) : null;
      if (!mod || !content) return null;
      const [before, after] = item.text.split('{link}');
      return (
        <li key={item.id}>
          {before}
          <Link href={calculatorPath(mod.definition, locale)}>{content.name}</Link>
          {after}
        </li>
      );
    }),
  );
  return <ul>{rows}</ul>;
}
