import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { searchText } from '@site/src/components/SiteSearch';

/**
 * Search inside the open phone drawer (spec 039 T011, #997); the bar's own search icon is covered
 * while the drawer is open. A plain form, so it opens /search/?q=... without loading the index here.
 * Renders nothing in the desktop bar.
 */
export default function DrawerSearch({ mobile = false }: { mobile?: boolean }): React.ReactElement | null {
  const action = useBaseUrl('/search/');
  if (!mobile) return null;
  return (
    <li className="menu__list-item">
      <form className="drawer-search" role="search" action={action}>
        <input type="search" name="q" required placeholder={searchText.placeholder()} aria-label={searchText.label()} autoComplete="off" enterKeyHint="search" />
        <button type="submit" aria-label={searchText.label()}>
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Zm5.5-2 5 5" />
          </svg>
        </button>
      </form>
    </li>
  );
}
