import React, { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { loadPagefind, normaliseQuery } from '@site/src/lib/pagefindSearch';
import { SearchResults, searchText, useSiteSearch } from '@site/src/components/SiteSearch';
import styles from './styles.module.css';

/**
 * Navbar search (D-2026-0116): Pagefind, loaded on first focus. It replaces the plugin's SearchBar, so
 * the `navbar__search` class stays on the root: custom.css positions the mobile and RTL layouts by it.
 * Wide screens show the box in the bar; at 996px and below an icon opens a full-width sheet.
 */
export default function SearchBar(): React.ReactElement {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false); // results panel
  const [expanded, setExpanded] = useState(false); // mobile sheet
  const [attempt, setAttempt] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const seeAllUrl = useBaseUrl('/search/');
  const { status, hits } = useSiteSearch(query, 8, attempt);

  const close = useCallback(() => {
    setOpen(false);
    setExpanded(false);
  }, []);

  // Close on a click outside and on Escape; Escape gives focus back to the box.
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [close]);

  // Warm the index as soon as the box is used, so the first keystrokes do not wait for the download.
  const warm = () => {
    void loadPagefind().catch(() => undefined);
  };

  const links = (): HTMLAnchorElement[] =>
    Array.from(rootRef.current?.querySelectorAll<HTMLAnchorElement>('[data-search-hit]') ?? []);

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      const first = links()[0];
      if (first) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const onPanelKey = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const all = links();
    const i = all.indexOf(document.activeElement as HTMLAnchorElement);
    if (i < 0) return;
    e.preventDefault();
    if (e.key === 'ArrowDown') (all[i + 1] ?? all[i]).focus();
    else if (i === 0) inputRef.current?.focus();
    else all[i - 1].focus();
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = normaliseQuery(query);
    if (q) window.location.assign(`${seeAllUrl}?q=${encodeURIComponent(q)}`);
  };

  const showPanel = open && normaliseQuery(query) !== '';
  const label = searchText.label();

  return (
    <div ref={rootRef} className={clsx('navbar__search', styles.root)}>
      <button
        type="button"
        className={styles.iconButton}
        aria-label={label}
        aria-expanded={expanded}
        onClick={() => {
          warm();
          setExpanded((v) => !v);
          setTimeout(() => inputRef.current?.focus(), 0);
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Zm5.5-2 5 5"
          />
        </svg>
      </button>

      <form className={clsx(styles.sheet, expanded && styles.sheetOpen)} role="search" onSubmit={onSubmit}>
        <input
          ref={inputRef}
          type="search"
          className={styles.input}
          placeholder={searchText.placeholder()}
          aria-label={label}
          aria-controls="site-search-results"
          aria-expanded={showPanel}
          autoComplete="off"
          enterKeyHint="search"
          value={query}
          onFocus={() => {
            warm();
            setOpen(true);
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={onInputKey}
        />
        {showPanel && (
          <div id="site-search-results" className={styles.panel} onKeyDown={onPanelKey}>
            <SearchResults status={status} hits={hits} onRetry={() => setAttempt((n) => n + 1)} onNavigate={close} />
            {status === 'ready' && hits.length > 0 && (
              <a className={styles.seeAll} href={`${seeAllUrl}?q=${encodeURIComponent(normaliseQuery(query))}`}>
                {searchText.seeAll()}
              </a>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
