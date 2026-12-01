import type { ResolvedPathname } from '$app/types';
import type { SearchSection } from './search_section.ts';

// A part of a snippet: a match of the query, or the text between matches.
export type SnippetPart = { text: string; match: boolean };

// A section that matches a query, with the text around its first match.
export type SearchResult = {
  area: string;
  page: string;
  heading?: string;
  href: ResolvedPathname;
  snippet: SnippetPart[];
};

// The most characters of a query that are searched.
const query_limit: number = 100;

// The characters of text a snippet shows, & how many of them come before its first match.
const snippet_length: number = 200;
const snippet_lead: number = 60;

// Finds the sections that hold every word of the query, best first. A word matches at the start of a word, so `enum`
// finds `enums` but not `the`.
export function search(sections: SearchSection[], query: string): SearchResult[] {
  const words = query.toLowerCase().slice(0, query_limit).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const patterns = words.map((word) => new RegExp(`(?<![\\p{L}\\p{N}_])${escape(word)}`, 'giu'));
  const scored: { section: SearchSection; score: number }[] = [];
  for (const section of sections) {
    const score = section_score(section, patterns);
    if (score > 0) scored.push({ section, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.map(({ section }) => ({
    area: section.area,
    page: section.page,
    heading: section.heading,
    // The site is served from the domain root, so a page's path is already resolved.
    href: (section.id ? `${section.href}#${section.id}` : section.href) as ResolvedPathname,
    snippet: snippet(section.text, patterns),
  }));
}

// Scores a section, or gets 0 if a word isn't in it. A heading counts most, then the page's title for its intro, then
// the text, then the code.
function section_score(section: SearchSection, patterns: RegExp[]): number {
  let score = 0;
  for (const pattern of patterns) {
    const page = count(section.page, pattern);
    const heading = count(section.heading ?? '', pattern);
    const text = count(section.text, pattern);
    const code = count(section.code, pattern);
    if (page + heading + text + code === 0) return 0;
    score += (heading ? 20 : 0) + (page && !section.heading ? 25 : 0) + Math.min(text, 5) * 2 + Math.min(code, 5);
  }
  return score;
}

// Gets the text around the first match, split into its matches & the text between them.
function snippet(text: string, patterns: RegExp[]): SnippetPart[] {
  const found = Math.min(...patterns.map((pattern) => first_index(text, pattern)));
  const first = found === Infinity ? 0 : found;
  let start = first < snippet_lead ? 0 : text.indexOf(' ', first - snippet_lead) + 1;
  if (start > first) start = first;
  let end = Math.min(text.length, start + snippet_length);
  if (end < text.length) end = Math.max(text.lastIndexOf(' ', end), first + 1);
  const shown = `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;

  const any = new RegExp(patterns.map((pattern) => pattern.source).join('|'), 'giu');
  const parts: SnippetPart[] = [];
  let last = 0;
  for (const match of shown.matchAll(any)) {
    if (match.index > last) parts.push({ text: shown.slice(last, match.index), match: false });
    parts.push({ text: match[0], match: true });
    last = match.index + match[0].length;
  }
  if (last < shown.length) parts.push({ text: shown.slice(last), match: false });
  return parts;
}

// Counts the matches of a pattern in a text.
function count(text: string, pattern: RegExp): number {
  return text.match(pattern)?.length ?? 0;
}

// Gets the index of the first match of a pattern, or Infinity.
function first_index(text: string, pattern: RegExp): number {
  pattern.lastIndex = 0;
  const index = text.search(pattern);
  return index < 0 ? Infinity : index;
}

// Escapes the characters that mean something in a pattern.
function escape(word: string): string {
  return word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
