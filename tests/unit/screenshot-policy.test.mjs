import { describe, it, expect } from 'vitest';
import { showProblems } from '../../scripts/media/screenshot-policy.mjs';

describe('screenshot policy', () => {
  it('allows textbook.com.pk pages in both languages', () => {
    expect(showProblems({ url: 'https://textbook.com.pk/ur/semester-4/efmp-409/course-overview/' })).toEqual([]);
    expect(showProblems({ url: 'https://www.textbook.com.pk/semester-4/efmp-409/', selector: 'figure' })).toEqual([]);
  });
  it('refuses other hosts unless a source note names the source', () => {
    expect(showProblems({ url: 'https://example.com/x' })[0]).toMatch(/source_note/);
    expect(showProblems({ url: 'https://moe.gov.pk/x', source_note: 'Source: MoE' })).toEqual([]);
  });
  it('refuses non-https, credentials, look-alike hosts and signed-in or admin paths', () => {
    expect(showProblems({ url: 'http://textbook.com.pk/' })).toContain('show.url must be https');
    expect(showProblems({ url: 'https://u:p@textbook.com.pk/' }).join()).toMatch(/credentials/);
    expect(showProblems({ url: 'https://textbook.com.pk.evil.com/' }).join()).toMatch(/not textbook.com.pk/);
    expect(showProblems({ url: 'https://textbook.com.pk/ur/admin/x' }).join()).toMatch(/admin/);
    expect(showProblems({ url: 'https://textbook.com.pk/account/' }).join()).toMatch(/signed-in/);
  });
  it('refuses file and javascript URLs and unsafe selectors', () => {
    expect(showProblems({ url: 'file:///etc/passwd' }).join()).toMatch(/https/);
    expect(showProblems({ url: 'javascript:alert(1)' }).length).toBeGreaterThan(0);
    expect(showProblems({ url: 'https://textbook.com.pk/', selector: 'a[href^="javascript:"]' }).join()).toMatch(/selector/);
    expect(showProblems({})).toEqual(['show.url is missing']);
  });
});
