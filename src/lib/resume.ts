import snapshot from '../data/credits.json';

export const RESUME_DOC =
  'https://docs.google.com/document/d/1MNgYnccC8d4III0oFvm88cUeGHK0xVi4uI7umW4X2m0';

/** Resume headings shown on the homepage, in order. Must match the Google Doc. */
const SECTIONS = ['TV/Film', 'Theater'];

export interface CreditSection {
  heading: string;
  rows: string[][];
}

const decode = (html: string) =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&rdquo;/g, '”')
    .replace(/&ldquo;/g, '“')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

/** Reads the credit tables out of the Google Doc's HTML export. */
export function parseCredits(html: string): CreditSection[] {
  return SECTIONS.map((heading) => {
    const start = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].find(
      (m) => decode(m[1]).toLowerCase() === heading.toLowerCase(),
    );
    if (!start) throw new Error(`Heading "${heading}" not found in the resume`);
    const after = html.slice(start.index + start[0].length);
    const section = after.slice(0, after.search(/<h1\b|$/));
    const rows = [...section.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)]
      .map((tr) =>
        [...tr[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map((td) => decode(td[1])),
      )
      .filter((cells) => cells[0]);
    if (!rows.length) throw new Error(`No credits under "${heading}" in the resume`);
    return { heading, rows };
  });
}

/**
 * Credits come from the Google Doc each time the site builds (daily, see
 * deploy.yml). If the Doc can't be read, the last saved copy is used so a
 * Google outage or a renamed heading never breaks the site.
 */
export async function getCredits(): Promise<CreditSection[]> {
  try {
    const res = await fetch(`${RESUME_DOC}/export?format=html`, {
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new Error(`Google Docs answered ${res.status}`);
    const credits = parseCredits(await res.text());
    console.log(`[resume] ${credits.flatMap((c) => c.rows).length} credits read from the Google Doc`);
    return credits;
  } catch (err) {
    // "::warning::" shows up as an annotation on the GitHub Actions run.
    console.warn(`\n::warning::Resume credits not refreshed, using saved copy: ${err}`);
    return snapshot;
  }
}
