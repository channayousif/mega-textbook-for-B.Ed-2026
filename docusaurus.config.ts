import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { config as loadEnv } from 'dotenv';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import rehypeTopicEnhance from './src/rehype/topic-enhance.mjs';
import rehypeAssessmentCards from './src/rehype/assessment-cards.mjs';
import remarkWithholdAnswers from './src/remark/withhold-answers.mjs';
import remarkGlossaryDefinitions from './src/remark/glossary-definitions.mjs';
import { textbookSidebarItems } from './sidebarItemsGenerator';
import { buildFigureAnimationIndex } from './src/lib/figureAnimations';

/**
 * Loads `.env.local` into `process.env` for local `npm run build`/`start` -
 * without this, DOCUSAURUS_SUPABASE_URL/ANON_KEY silently come through empty
 * (no error), and every auth-gated UI (NavbarAuthWidget, AuthGuard) just
 * renders nothing. CI is unaffected: it sets these as real environment
 * variables via the workflow's own `env:` block, and dotenv silently no-ops
 * when `.env.local` doesn't exist rather than overriding anything.
 */
loadEnv({ path: '.env.local' });

/**
 * Bilingual Content Platform (FR-001..FR-006).
 * - i18n: en (default, LTR) + ur (RTL) with a per-page locale dropdown.
 * - Docs at site root (routeBasePath '/') so the catalog is the home (SC-003).
 * - Bilingual static search: Pagefind, built after the site build by scripts/build-search-index.mjs (D-2026-0116);
 *   the navbar box is the swizzled src/theme/SearchBar and the full page is src/pages/search.tsx.
 * Verify version-sensitive keys against current Docusaurus v3 docs (Context7).
 */
/**
 * Units resting at Constitution Art. VII.7 provisional review, as `COURSE:unit`
 * keys, read at config time from the report `prebuild`/`prestart` just wrote.
 *
 * Read here rather than fetched in the browser so the "Final Review Pending"
 * notice is server-rendered: a disclosure that appears only after hydration is
 * invisible to crawlers and flashes in late for readers, which is exactly the
 * wrong behaviour for a notice about content trustworthiness. (Footer.tsx's
 * runtime `fetchContentIndex` is fine for a "mark as studied" button; this is
 * not that.)
 *
 * FAILS LOUD, deliberately (ADR-0026). This used to `catch { return [] }` on the
 * grounds that a missing report should not break `docusaurus start`. That was
 * defensible while a banner meant "reviewed but uncertified". It is not
 * defensible now: since publication no longer waits on review, a unit with no
 * banner is a unit claiming to be certified. A swallowed read error therefore
 * publishes the whole corpus as certified, silently, on a green build - the
 * exact failure the notice exists to prevent.
 *
 * So a missing, malformed or STALE report is a build failure. Staleness is
 * checked against the tracker digests the report recorded when it was written;
 * `prebuild`/`prestart` regenerate it, so the happy path is unchanged.
 */
type PublicationTier = 'certified' | 'provisional' | 'gated' | 'unpublished';
const NOTICE_TIERS: PublicationTier[] = ['provisional', 'gated'];

function reviewNotices(): Record<string, PublicationTier> {
  let raw: string;
  try {
    raw = readFileSync('./static/content-status.json', 'utf8');
  } catch {
    throw new Error(
      'static/content-status.json is missing. Every publication notice is derived from it, '
      + 'so building without it would publish unreviewed units with no notice. '
      + 'Run: npm run build:content-status',
    );
  }

  const report = JSON.parse(raw);
  if (!Array.isArray(report.courses)) {
    throw new Error('static/content-status.json has no `courses` array; it is malformed.');
  }

  for (const [path, digest] of Object.entries(report.trackers ?? {})) {
    const actual = createHash('sha256').update(readFileSync(path)).digest('hex');
    if (actual !== digest) {
      throw new Error(
        `static/content-status.json is stale: ${path} has changed since it was generated. `
        + 'Publication tiers would be wrong. Run: npm run build:content-status',
      );
    }
  }

  const notices: Record<string, PublicationTier> = {};
  for (const course of report.courses) {
    for (const unit of course.units ?? []) {
      if (!unit.authored) continue;
      const tier = unit.publication as PublicationTier | undefined;
      if (tier === undefined) {
        throw new Error(
          `${course.course_code} unit ${unit.unit_no} has no \`publication\` field. `
          + 'Regenerate the report: npm run build:content-status',
        );
      }
      // An unrecognised tier must not silently mean "no notice". Anything the
      // build does not understand is disclosed at the strongest level.
      if (!['certified', 'provisional', 'gated', 'unpublished'].includes(tier)) {
        notices[`${course.course_code}:${unit.unit_no}`] = 'gated';
        continue;
      }
      if (NOTICE_TIERS.includes(tier)) notices[`${course.course_code}:${unit.unit_no}`] = tier;
    }
  }
  return notices;
}

/** Owner ruling, 2026-11-04: the site is textbook.com.pk, and درسی کتابیں on Urdu pages. */
const SITE_TITLE = process.env.DOCUSAURUS_CURRENT_LOCALE === 'ur' ? 'درسی کتابیں' : 'textbook.com.pk';

/**
 * Landing page counts, from the same build-time report as the notices above, so they
 * can never go stale or be typed by hand. Urdu units are counted from the Urdu tree,
 * because a unit's translation_status says how far review went, not whether it exists.
 */
function siteStats() {
  const report = JSON.parse(readFileSync('./static/content-status.json', 'utf8'));
  const units = report.courses.flatMap((c: { units?: { authored?: boolean; figures?: { placed?: number } }[] }) => c.units ?? []);
  const authored = units.filter((u: { authored?: boolean }) => u.authored);
  const urduRoot = './i18n/ur/docusaurus-plugin-content-docs/current';
  const urduUnits = (readdirSync(urduRoot, { recursive: true }) as string[])
    .filter((p) => /unit-\d+[\\/]index\.mdx$/.test(p)).length;
  return {
    courses: report.courses.filter((c: { units?: { authored?: boolean }[] }) => c.units?.some((u) => u.authored)).length,
    units: authored.length,
    urduUnits,
    figures: authored.reduce((sum: number, u: { figures?: { placed?: number } }) => sum + (u.figures?.placed ?? 0), 0),
  };
}

/**
 * Feature 028: the newest automatic news events for the ticker, from the feed that
 * prebuild derives from git history (scripts/build-news-feed.mjs). Embedding them
 * here prerenders the ticker, so it shows without JavaScript and never shifts the
 * layout. A missing feed (a bare `docusaurus start`) is simply an empty ticker.
 */
function newsFeed() {
  try {
    const feed = JSON.parse(readFileSync('./static/news-feed.json', 'utf8'));
    // The newest 40 events, trimmed to what the ticker shows; it groups bursts and splits them into
    // rows (src/lib/newsMerge.ts). The full 60-day list is fetched by the "View all" panel.
    return (feed.events ?? []).slice(0, 40).map(({ id, type, gate, date, course_code, unit_no, title_en, title_ur, course_title_en, course_title_ur, permalink, count }) => (
      { id, type, gate, date, course_code, unit_no, title_en, title_ur, course_title_en, course_title_ur, permalink, count }));
  } catch {
    return [];
  }
}

/**
 * Feature 030 (T040/T041): public course teasers by course code, from the `teasers` key that
 * scripts/build-studio-index.mjs writes (prebuild/prestart). Read at build time so the overview
 * player and the catalogue's teaser button are in the static HTML: no fetch, no layout shift.
 */
function courseTeasers(): Record<string, { youtube_id: string; title: string; locale: string }> {
  try {
    return JSON.parse(readFileSync('./static/studio-index.json', 'utf8')).teasers ?? {};
  } catch {
    return {};
  }
}

/**
 * The home page's "Courses in 30 seconds" picks (two most watched, two newest), chosen at build
 * time by build-studio-index.mjs from the public teasers and specs/studio/teaser-stats.json.
 */
function homeTeasers(): Array<{ code: string; youtube_id: string; title: string; locale: string; semester: number; reason: 'top' | 'latest' }> {
  try {
    return JSON.parse(readFileSync('./static/studio-index.json', 'utf8')).homeTeasers ?? [];
  } catch {
    return [];
  }
}

/** Feature 032: approved, playable animations of placed figures, keyed by figure base path. */
function figureAnimations() {
  try {
    return buildFigureAnimationIndex(JSON.parse(readFileSync('./specs/studio/animations/placed.json', 'utf8')));
  } catch {
    return {};
  }
}

/** Per-course counts for the catalogue, from the same sources as siteStats(). */
function courseStatus() {
  const report = JSON.parse(readFileSync('./static/content-status.json', 'utf8'));
  const urduRoot = './i18n/ur/docusaurus-plugin-content-docs/current';
  const urduFiles = (readdirSync(urduRoot, { recursive: true }) as string[]).map((p) => p.replaceAll('\\', '/'));
  const status: Record<string, { units: number; urdu: number }> = {};
  for (const course of report.courses as { course_code: string; units?: { authored?: boolean }[] }[]) {
    const units = (course.units ?? []).filter((u) => u.authored).length;
    if (units === 0) continue;
    const folder = `/${course.course_code.toLowerCase()}/unit-`;
    const urdu = urduFiles.filter((p) => p.includes(folder) && /unit-\d+\/index\.mdx$/.test(p)).length;
    status[course.course_code] = { units, urdu };
  }
  return status;
}

/** Each page carries only the glossary terms it uses (#995). */
const glossaryDefinitions: [typeof remarkGlossaryDefinitions, { path: string }] = [remarkGlossaryDefinitions, { path: './glossary.json' }];

const config: Config = {
  title: SITE_TITLE,
  tagline: 'Platform for current & future teachers and teacher educators',
  favicon: 'img/kit/favicon.svg',
  url: 'https://textbook.com.pk',
  baseUrl: '/',
  trailingSlash: true, // emit /path/index.html so plain static file servers (nginx/Apache) serve directory URLs
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  // Logo kit v2 icons (2026-11-07), served from img/kit/: the v1 files had the same
  // names under img/brand/, and a 30-day cache kept showing them. SVG favicon above,
  // PNG fallback, touch icon and
  // the install manifest. The video studio's brand-bible uses the same v2 mark.
  headTags: [
    { tagName: 'link', attributes: { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/img/kit/icon-48.png' } },
    { tagName: 'link', attributes: { rel: 'apple-touch-icon', sizes: '180x180', href: '/img/kit/icon-180.png' } },
    { tagName: 'link', attributes: { rel: 'manifest', href: '/site.webmanifest' } },
    { tagName: 'meta', attributes: { name: 'theme-color', content: '#123E43' } },
    // Marks a returning visitor before paint, the reason `data-theme` works without a
    // flash (ADR-0018), so the landing page can reserve the welcome strip's height.
    {
      tagName: 'script',
      attributes: {},
      innerHTML: "try{var k=Object.keys(localStorage);if(localStorage.getItem('last-read')||k.some(function(x){return x.indexOf('sb-')===0&&x.slice(-11)==='-auth-token'}))document.documentElement.setAttribute('data-returning','1')}catch(e){}",
    },
  ],

  scripts: [
    {
      src: 'https://analytics.ahrefs.com/analytics.js',
      'data-key': 'ij+YRkZRrZobEWUujGJjDQ',
      async: true,
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ur'],
    localeConfigs: {
      en: { label: 'English', direction: 'ltr', htmlLang: 'en' },
      ur: { label: 'اردو', direction: 'rtl', htmlLang: 'ur' },
    },
  },

  /**
   * Auth config surfaced to client code (Spec 002).
   * `process.env` is NOT readable from the browser bundle, so these must pass
   * through customFields and be read via useDocusaurusContext().siteConfig.customFields.
   *
   * Both values are public by design: the anon key is safe to ship ONLY because
   * Row-Level Security is enabled on every table (Constitution Art. V.1/V.2).
   * The service-role key must never appear here or anywhere under src/ -
   * `npm run check:no-service-key` fails the build if it does.
   */
  customFields: {
    supabaseUrl: process.env.DOCUSAURUS_SUPABASE_URL ?? '',
    supabaseAnonKey: process.env.DOCUSAURUS_SUPABASE_ANON_KEY ?? '',
    reviewNotices: reviewNotices(),
    siteStats: siteStats(),
    courseStatus: courseStatus(),
    newsFeed: newsFeed(),
    courseTeasers: courseTeasers(),
    homeTeasers: homeTeasers(),
    figureAnimations: figureAnimations(),
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          // Unit/topic numbers, overview-first order and Urdu labels come from data.
          sidebarItemsGenerator: textbookSidebarItems,
          // UX refresh: styles the nine-part topic cycle (sections, callouts,
          // Bloom chips) from existing markup, without editing any content file.
          // Feature 034 T021 (#808): question cards on unit assessment pages, same approach.
          rehypePlugins: [rehypeTopicEnhance, rehypeAssessmentCards],
          // Answer keys and marking guidance stay out of the public build (2026-12-13 review):
          // the final answers section of each unit assessment and course review is dropped
          // before MDX compiles, so it reaches neither the HTML, the JS bundle nor the search index.
          beforeDefaultRemarkPlugins: [remarkWithholdAnswers, glossaryDefinitions],
        },
        blog: false,
        theme: {
          customCss: ['./src/css/tokens.css', './src/css/custom.css', './src/css/app.css'],
        },
        // Google Analytics is ./src/plugins/deferred-gtag.mjs, which loads it after the first screen.
        // The sitemap shipped on pure defaults: 88 URLs at a uniform
        // weekly/0.5, including 35 auth-gated /app/* pages and /search/, all
        // of which render empty behind a guard for a crawler. Excluding them
        // is the single biggest crawl-budget win available here.
        sitemap: {
          // Both the default-locale paths AND the /ur/-prefixed ones: the
          // Urdu sitemap is generated with the locale baseUrl, so '/app/**'
          // alone left all 35 auth-gated pages in build/ur/sitemap.xml.
          ignorePatterns: ['/app/**', '/search', '/search/**', '/ur/app/**', '/ur/search', '/ur/search/**'],
          changefreq: 'weekly',
          priority: 0.5,
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    // Feature 034 T020 (#807): pages without an Urdu file, for the language toggle and callout.
    './src/plugins/urdu-pages.mjs',
    // #991: preload the heading font on English pages.
    './src/plugins/font-preload.mjs',
    // #995: no code highlighter, no chunk names in the bundle.
    './src/plugins/lean-bundles.mjs',
    ['./src/plugins/deferred-gtag.mjs', { trackingID: 'G-2DCL2X01DL' }],
    /**
     * Second docs-plugin instance for the Student/Teacher Guides (Spec 004,
     * ADR-0009, research.md R6, T001). Kept deliberately separate from the
     * curriculum docs instance above - its topic-based navigation (guide ->
     * guide) has nothing to do with the curriculum's semester -> course ->
     * unit hierarchy, and mixing the two would confuse both the sidebar and
     * Spec 001's SC-003 promise that the curriculum catalog is the site's home.
     */
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'guides',
        path: 'guides',
        routeBasePath: 'guides',
        sidebarPath: './sidebars-guides.ts',
        beforeDefaultRemarkPlugins: [glossaryDefinitions],
      },
    ],
    /**
     * Third docs instance: the licence content track (Feature 015, ADR-0020;
     * reshaped by Feature 024 into a code-free STEDA Part II topic list under
     * `licence/pedagogy/<heading>/<subtopic>.mdx`).
     *
     * Keeping it in its own instance rather than a semester folder avoids
     * recording a false fact about the approved programme in the URL and the
     * sidebar: nothing here is a degree course.
     *
     * `id` is load-bearing: omit it and the instance silently merges into the
     * first one (the failure mode Spec 004's quickstart records). It also fixes
     * the Urdu tree at i18n/ur/docusaurus-plugin-content-docs-licence/, which
     * scripts/lib/content-roots.mjs derives rather than assumes.
     */
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'licence',
        path: 'licence',
        routeBasePath: 'licence',
        sidebarPath: './sidebars-licence.ts',
        beforeDefaultRemarkPlugins: [glossaryDefinitions],
      },
    ],
    /**
     * Feature 024: redirects for licence URLs retired by the topic-list
     * migration (the old EED-313 course pages). The list is content, kept in
     * catalog/licence-redirects.json so a migration never needs a config edit.
     */
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          ...(JSON.parse(readFileSync('./catalog/licence-redirects.json', 'utf8')) as {
            redirects: { from: string; to: string }[];
          }).redirects,
          // Feature 034 T012 (#799): the admin guide moved into the admin console (admins only).
          { from: '/guides/admin-guide', to: '/app/admin/guide' },
        ],
      },
    ],
  ],

  themeConfig: {
    // Without this there is no og:image at all, while twitter:card is
    // summary_large_image - so every WhatsApp/social share rendered a blank
    // card. WhatsApp matters a great deal for this audience.
    image: 'img/kit/social-card.png',
    metadata: [
      { name: 'keywords', content: 'textbooks, teacher education, ADE, B.Ed Hons, STEDA, teaching licence, Sindh, learning platform, LMS, Pakistan, bilingual textbook, Urdu, EFMP, GECE' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { property: 'og:site_name', content: SITE_TITLE },
      { property: 'og:type', content: 'website' },
    ],
    navbar: {
      items: [
        // Phone drawer only (#997): search at the top of the open menu.
        { type: 'custom-drawerSearch', position: 'left' },
        // Programme switcher first (owner request, 2026-11-03), the same choice
        // the CourseNavBar's first segment offers on every docs page. It is the
        // licence track's navbar entry (Feature 015, T027); the track stays out of
        // the semester sidebar because EED-313 is not part of the approved 2026
        // scheme (research R3).
        {
          type: 'dropdown',
          label: 'Programmes',
          position: 'left',
          items: [
            { to: '/intro', label: 'B.Ed', activeBaseRegex: '/(semester-\\d|intro)' },
            { to: '/licence/', label: 'Teaching licence', activeBaseRegex: '/licence/' },
          ],
        },
        { to: '/#features', label: 'Features', position: 'left', activeBaseRegex: '^$' },
        { to: '/guides/teacher-guide/', label: 'Teachers', position: 'left' },
        { to: '/contact', label: 'Contact', position: 'left' },
        // Spec 010 follow-up, 2026-09-07 - registers
        // src/components/MobileTopBarWidgets.tsx; renders nothing at
        // desktop widths, a compact locale-switch + sign-in-status pair at
        // <=996px, placed first so it sits left of the mobile search icon.
        { type: 'custom-mobileTopBar', position: 'right' },
        // EN | اردو segmented toggle (owner choice 2026-11-08), replacing the stock
        // localeDropdown: src/components/LanguageToggleNavbarItem.tsx.
        { type: 'custom-languageToggle', position: 'right' },
        { type: 'search', position: 'right' },
        // Spec 004, T007 - registers src/components/DashboardNavLink.tsx;
        // renders nothing unless signed in as a student.
        { type: 'custom-dashboardLink', position: 'right' },
        // Spec 005, T003 - registers src/components/TeacherDashboardNavLink.tsx;
        // renders nothing unless signed in as a teacher.
        { type: 'custom-teacherDashboardLink', position: 'right' },
        // Spec 002, T030 - registers src/components/NavbarAuthWidget.tsx via
        // the swizzled src/theme/NavbarItem/ComponentTypes.tsx.
        { type: 'custom-authWidget', position: 'right' },
        { to: '/intro', label: 'Start reading', position: 'right', className: 'navbar-cta' },
      ],
    },
    footer: {
      style: 'dark',
      logo: { alt: 'textbook.com.pk', src: 'img/kit/bilingual-reverse.svg', height: 96 }, // 384px wide, above the kit's 360px minimum
      links: [
        { title: 'Programmes', items: [{ label: 'B.Ed', to: '/intro' }, { label: 'Teaching licence', to: '/licence/' }] },
        { title: 'For you', items: [{ label: 'Create an account', to: '/app/signup' }, { label: 'Become a reviewer', to: '/app/reviewer/apply' }] },
        { title: 'Guides', items: [{ label: 'Student guide', to: '/guides/student-guide/' }, { label: 'Teacher guide', to: '/guides/teacher-guide/' }] },
        { title: 'About', items: [{ label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' }, { label: 'Privacy & Cookies', to: '/privacy' }, { label: 'Terms of Use', to: '/terms' }] },
      ],
      copyright: 'textbook.com.pk - a bilingual textbook collection and learning platform for ADE, B.Ed Hons and STEDA teacher-licence aspirants.',
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
