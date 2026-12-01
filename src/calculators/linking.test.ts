import { describe, expect, it } from 'vitest';
import { HUB_GUIDES, START_HERE } from '@/content/linking';
import { CALCULATORS, MODULES } from './registry';

/** Internal linking rules (ADR-031). */
const MIN_INLINKS = 3;
const ids = new Set(CALCULATORS.map((c) => c.id));

describe('internal linking', () => {
  it.each(CALCULATORS.map((c) => [c.id, c] as const))('%s lists 5 or 6 related', (id, c) => {
    expect(c.related.length).toBeGreaterThanOrEqual(5);
    expect(c.related.length).toBeLessThanOrEqual(6);
    expect(new Set(c.related).size, 'no repeats').toBe(c.related.length);
    expect(c.related).not.toContain(id);
  });

  it(`every calculator is linked from at least ${MIN_INLINKS} other calculators`, async () => {
    const from = new Map<string, Set<string>>([...ids].map((i) => [i, new Set()]));
    for (const m of MODULES) {
      const content = await m.content.en!();
      for (const r of [...m.definition.related, ...(content.seeAlso ?? []).map((s) => s.id)])
        from.get(r)?.add(m.definition.id);
    }
    const low = [...from]
      .filter(([, s]) => s.size < MIN_INLINKS)
      .map(([i, s]) => `${i}: ${s.size}`);
    expect(low, 'add these to the related lists of calculators on the same topic').toEqual([]);
  });

  it('see-also sentences link to another real calculator exactly once', async () => {
    for (const m of MODULES)
      for (const locale of m.definition.locales)
        for (const s of (await m.content[locale]!()).seeAlso ?? []) {
          expect(ids.has(s.id), `${m.definition.id} → ${s.id}`).toBe(true);
          expect(s.id).not.toBe(m.definition.id);
          expect(s.text.split('{link}'), s.text).toHaveLength(2);
        }
  });

  it('category guides stay in their category, and featured calculators exist', () => {
    for (const guides of Object.values(HUB_GUIDES))
      for (const [cat, items] of Object.entries(guides))
        for (const s of items ?? []) {
          expect(CALCULATORS.find((c) => c.id === s.id)?.category, `${cat}: ${s.id}`).toBe(cat);
          expect(s.text.split('{link}'), s.text).toHaveLength(2);
        }
    for (const id of START_HERE) expect(ids.has(id), id).toBe(true);
  });
});
