import sections from 'virtual:docs-index';
import { search } from '#lib/search/search.ts';
import type { PageServerLoad } from './$types';

// Searches the docs for the `q` of the address.
export const load: PageServerLoad = ({ url }) => {
  const query = (url.searchParams.get('q') ?? '').trim();
  return { query, results: search(sections, query) };
};
