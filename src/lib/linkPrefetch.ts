/**
 * Docusaurus downloads the page behind every link as soon as the link is on screen: 228 KB on the
 * homepage for pages most readers never open (#995). Readers here are often on paid mobile data, so
 * that is turned off. Pointing at or touching a link still preloads its page (Link calls `preload`).
 *
 * The object on window is frozen, so it is replaced rather than edited.
 */
type DocusaurusGlobal = { prefetch: (path: string) => unknown; preload: (path: string) => unknown };

export function stopLinkPrefetch(win: { docusaurus?: unknown }): void {
  const current = win.docusaurus as DocusaurusGlobal | undefined;
  if (!current?.preload) return;
  win.docusaurus = Object.freeze({ ...current, prefetch: () => false });
}
