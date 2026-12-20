import React, { useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import { useLocation } from '@docusaurus/router';
import { translate } from '@docusaurus/Translate';
import { normaliseQuery } from '@site/src/lib/pagefindSearch';
import { SearchResults, searchText, useSiteSearch } from '@site/src/components/SiteSearch';
import styles from './search.module.css';

/** Full results page (`/search/?q=...`, `/ur/search/?q=...`). The navbar box links here for "See all results". */
export default function SearchPage(): React.ReactElement {
  const { search } = useLocation();
  const initial = new URLSearchParams(search).get('q') ?? '';
  const [query, setQuery] = useState(initial);
  const [submitted, setSubmitted] = useState(initial);
  const [attempt, setAttempt] = useState(0);
  const { status, hits } = useSiteSearch(submitted, 50, attempt);

  // Follow the address when it changes (back button, a link from the navbar box).
  useEffect(() => {
    const q = new URLSearchParams(search).get('q') ?? '';
    setQuery(q);
    setSubmitted(q);
  }, [search]);

  const title = translate({ id: 'search.pageTitle', message: 'Search the textbook' });
  return (
    <Layout title={title}>
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <main className={styles.page}>
        <h1>{title}</h1>
        <form
          role="search"
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault();
            const q = normaliseQuery(query);
            setSubmitted(q);
            const url = new URL(window.location.href);
            if (q) url.searchParams.set('q', q);
            else url.searchParams.delete('q');
            window.history.replaceState(null, '', url);
          }}
        >
          <input
            type="search"
            className={styles.input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchText.placeholder()}
            aria-label={searchText.label()}
            autoComplete="off"
            enterKeyHint="search"
          />
          <button type="submit" className={styles.button}>
            {searchText.label()}
          </button>
        </form>
        <div className={styles.results}>
          <SearchResults status={status} hits={hits} onRetry={() => setAttempt((n) => n + 1)} />
        </div>
      </main>
    </Layout>
  );
}
