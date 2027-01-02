# textbook-seo reference

## One-time access (owner)

1. In Google Cloud Console, in any project, enable **Google Search Console API** and
   **Google Analytics Data API** (both free).
2. IAM and Admin, Service Accounts: create `textbook-seo`, with no project role. Add a JSON key.
3. Search Console, the `textbook.com.pk` property, Settings, Users and permissions: add the
   account's email as **Restricted**.
4. Google Analytics, Admin, Property access management: add the same email as **Viewer**.
5. Copy the key to the server yourself as `~/.config/textbook-seo/sa.json`, then
   `chmod 600` it. Never paste it into a chat or a repository.
6. Put the numeric property id (Admin, Property details) in `~/.config/textbook-seo/config.json` as
   `{"ga4_property_id": "<number>"}`, which the weekly run reads. `GA4_PROPERTY_ID` in `.env.local` also works for a
   run by hand.

Optional overrides: `SEO_SA_KEY` (key path), `GSC_SITE` (default `sc-domain:textbook.com.pk`).

## Site facts

- Docusaurus 3, locales `en` at `/` and `ur` (RTL) at `/ur/`, trailing slashes on.
- Tracks: `/semester-NN/course/unit-NN/...` (B.Ed), `/licence/...`, `/guides/...`.
- Canonical and hreflang (`en`, `ur`, `x-default`) come from Docusaurus.
- Sitemaps: `/sitemap-index.xml` lists one per locale. `/app/` and `/search` are disallowed.
- Descriptions: MDX front matter, shortened at render time by `src/lib/seoDescription.ts`;
  overrides by permalink in `src/data/seo-descriptions.json`. Urdu is cut only at a sentence end,
  otherwise at a word.
- JSON-LD and meta tags for doc pages: `src/theme/DocItem/Metadata/index.tsx`.
- Homepage copy: `src/components/landing/copy.ts`.
- Untranslated Urdu pages show English text, so English descriptions repeat under `/ur/`.
- Analytics: the `gtag` preset option in `docusaurus.config.ts`. Search Console is verified by DNS.
- Deploy is automatic from `main`. Static files are cached for 30 days: a changed image needs a
  new path.
- Ahrefs is on the free plan: only Domain Rating works; no project, Search Console or keyword data.
