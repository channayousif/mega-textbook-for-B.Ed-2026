import React, { useEffect, useState } from 'react';
import { translate } from '@docusaurus/Translate';
import { normaliseQuery, runSearch, type SearchHit } from '@site/src/lib/pagefindSearch';
import styles from './styles.module.css';

export type SearchStatus = 'idle' | 'loading' | 'ready' | 'error';

/** Messages are bilingual through `translate` (Urdu in i18n/ur/code.json). */
export const searchText = {
  placeholder: () => translate({ id: 'search.placeholder', message: 'Search the textbook', description: 'Search box placeholder' }),
  label: () => translate({ id: 'search.label', message: 'Search', description: 'Accessible name of the search box and button' }),
  loading: () => translate({ id: 'search.loading', message: 'Searching...', description: 'Shown while results load' }),
  none: () => translate({ id: 'search.none', message: 'No results', description: 'Shown when nothing matches' }),
  failed: () => translate({ id: 'search.failed', message: 'Search could not load. Check your connection and try again.' }),
  retry: () => translate({ id: 'search.retry', message: 'Try again' }),
  seeAll: () => translate({ id: 'search.seeAll', message: 'See all results' }),
  results: (n: number) =>
    translate({ id: 'search.resultsCount', message: '{count} results shown' }, { count: String(n) }),
};

/**
 * Search state for one query. `attempt` re-runs a failed search (the retry button). The index is
 * fetched by `runSearch` on first use, so nothing is downloaded until a reader types.
 */
export function useSiteSearch(query: string, limit: number, attempt = 0): { status: SearchStatus; hits: SearchHit[] } {
  const [state, setState] = useState<{ status: SearchStatus; hits: SearchHit[] }>({ status: 'idle', hits: [] });
  useEffect(() => {
    if (!normaliseQuery(query)) {
      setState({ status: 'idle', hits: [] });
      return undefined;
    }
    let cancelled = false;
    setState((s) => ({ status: 'loading', hits: s.hits }));
    runSearch(query, limit)
      .then((hits) => {
        if (!cancelled && hits !== null) setState({ status: 'ready', hits });
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error', hits: [] });
      });
    return () => {
      cancelled = true;
    };
  }, [query, limit, attempt]);
  return state;
}

interface ResultsProps {
  status: SearchStatus;
  hits: SearchHit[];
  onRetry: () => void;
  onNavigate?: () => void;
}

/** The result list and its states, shared by the navbar box and the /search page. */
export function SearchResults({ status, hits, onRetry, onNavigate }: ResultsProps): React.ReactElement | null {
  if (status === 'idle') return null;
  if (status === 'error') {
    return (
      <div className={styles.message} role="alert">
        <p>{searchText.failed()}</p>
        <button type="button" className={styles.retry} onClick={onRetry}>
          {searchText.retry()}
        </button>
      </div>
    );
  }
  if (status === 'loading' && hits.length === 0) {
    return (
      <p className={styles.message} role="status">
        {searchText.loading()}
      </p>
    );
  }
  if (hits.length === 0) {
    return (
      <p className={styles.message} role="status">
        {searchText.none()}
      </p>
    );
  }
  return (
    <>
      <p className={styles.visuallyHidden} role="status">
        {searchText.results(hits.length)}
      </p>
      <ul className={styles.list}>
        {hits.map((hit) => (
          <li key={hit.url} className={styles.item}>
            <a href={hit.url} className={styles.link} onClick={onNavigate} data-search-hit>
              <span className={styles.title}>{hit.title}</span>
              <span className={styles.excerpt}>
                {hit.excerpt.map((p, i) => (p.mark ? <mark key={i}>{p.text}</mark> : <React.Fragment key={i}>{p.text}</React.Fragment>))}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
