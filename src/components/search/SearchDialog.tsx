'use client';

import * as Dialog from '@radix-ui/react-dialog';
import MiniSearch from 'minisearch';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { fill } from '@/lib/fill';
import { Icon } from '@/components/ui/Icon';
import type { SearchDoc } from '@/lib/search-index';
import { inlineAnswer } from '@/lib/inline-answer';
import { formatSignificant } from '@/engine/format';

export interface SearchLabels {
  open: string;
  placeholder: string;
  label: string;
  noResults: string;
  hint: string;
  results: string;
  answer: string;
  showWorking: string;
}

export default function SearchDialog({
  open,
  onOpenChange,
  labels,
  locale,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  labels: SearchLabels;
  locale: string;
}) {
  const t = (k: keyof SearchLabels) => labels[k];
  const [docs, setDocs] = useState<SearchDoc[] | null>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/${locale}/search-index.json`)
      .then((r) => r.json() as Promise<SearchDoc[]>)
      .then((d) => !cancelled && setDocs(d))
      .catch(() => !cancelled && setDocs([]));
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const engine = useMemo(() => {
    if (!docs) return null;
    const ms = new MiniSearch<SearchDoc>({
      fields: ['title', 'synonyms', 'description', 'category'],
      storeFields: ['title', 'description', 'url', 'category'],
      searchOptions: { boost: { title: 3, synonyms: 2 }, fuzzy: 0.2, prefix: true },
    });
    ms.addAll(docs);
    return ms;
  }, [docs]);

  const found = useMemo(() => {
    if (!engine || !query.trim()) return docs?.slice(0, 8) ?? [];
    return engine.search(query).slice(0, 12) as unknown as SearchDoc[];
  }, [engine, docs, query]);

  // An inline answer ("15% of 240 = 36") becomes the first option, linking to its calculator.
  const answer = useMemo(() => {
    const a = inlineAnswer(query, locale);
    const doc = a && docs?.find((d) => d.id === a.calculator);
    if (!a || !doc) return null;
    return {
      title: `${a.question} = ${formatSignificant(a.value, locale, 10)}${a.suffix ? ` ${a.suffix}` : ''}`,
      description: `${t('showWorking')}: ${doc.title}`,
      url: `${doc.url}?${new URLSearchParams(a.params).toString()}`,
      category: t('answer'),
    };
  }, [query, locale, docs, labels]); // eslint-disable-line react-hooks/exhaustive-deps

  const results = useMemo(
    () => (answer ? [answer as SearchDoc, ...found] : found),
    [answer, found],
  );

  const go = (url: string) => {
    onOpenChange(false);
    window.location.assign(url);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-[#08101c]/40" />
        <Dialog.Content
          data-clarity-mask="True"
          className="fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-2xl border-line bg-surface shadow-2xl sm:top-[10vh] sm:rounded-lg sm:border"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            inputRef.current?.focus();
          }}
        >
          <Dialog.Title className="sr-only">{t('label')}</Dialog.Title>
          <Dialog.Description className="sr-only">{t('hint')}</Dialog.Description>
          <div className="flex items-center gap-3 border-b border-line px-4">
            <Icon name="search" size={20} className="text-subtle" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setActive((a) => Math.min(a + 1, results.length - 1));
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActive((a) => Math.max(a - 1, 0));
                } else if (e.key === 'Enter' && results[active]) {
                  e.preventDefault();
                  go(results[active].url);
                }
              }}
              placeholder={t('placeholder')}
              aria-label={t('label')}
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
              autoComplete="off"
              spellCheck={false}
              className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-subtle"
            />
            <Dialog.Close className="rounded-sm px-1.5 py-0.5 font-mono text-xs text-subtle ring-1 ring-line hover:text-text">
              Esc
            </Dialog.Close>
          </div>
          <ul
            id={listId}
            role="listbox"
            aria-label={t('label')}
            className="max-h-[60vh] overflow-y-auto p-2"
          >
            {results.map((r, i) => (
              <li
                key={`${i}-${r.url}`}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => go(r.url)}
                className="flex cursor-pointer items-baseline justify-between gap-4 rounded-md px-3 py-2.5 aria-selected:bg-brand-wash"
              >
                <span className="min-w-0">
                  <span className={`block font-medium ${r === answer ? 'num text-lg' : ''}`}>
                    {r.title}
                  </span>
                  <span className="block text-sm text-muted">{r.description}</span>
                </span>
                <span className="shrink-0 text-xs text-subtle">{r.category}</span>
              </li>
            ))}
            {docs && query.trim() !== '' && results.length === 0 && (
              <li className="px-3 py-6 text-center text-sm text-muted">
                {fill(t('noResults'), { query })}
                <br />
                {t('hint')}
              </li>
            )}
          </ul>
          <p className="sr-only" aria-live="polite">
            {docs ? fill(t('results'), { count: results.length }) : ''}
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
