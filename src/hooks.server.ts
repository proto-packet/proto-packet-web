import type { RequestEvent } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { canonical_path } from '#lib/page/canonical_path.ts';

// How long a browser keeps a page. A deploy removes the old js files, so this stays short.
const browser_cache: string = 'public, max-age=300';

// How long the edge keeps a page, then serves it while it refreshes. Each deploy starts with an empty cache.
const edge_cache: string = 'public, max-age=3600, stale-while-revalidate=604800';

// How long a crawler should wait after a 503, in seconds.
const retry_after: string = '60';

// The headers of every page. The site has no logins, so these stay simple.
const security_headers: [string, string][] = [
  ['referrer-policy', 'strict-origin-when-cross-origin'],
  ['x-content-type-options', 'nosniff'],
  ['x-frame-options', 'SAMEORIGIN'],
];

// Sends a path to the address it should have, and sets the headers of every page. Every page is public, since none
// depends on who is viewing it.
export const handle: Handle = async ({ event, resolve }) => {
  const { pathname, search } = event.url;
  const target = canonical_path(pathname);
  const response =
    target === pathname
      ? await resolve(event)
      : new Response(null, { status: 301, headers: { location: `${target}${search}` } });
  for (const [name, value] of security_headers) {
    response.headers.set(name, value);
  }
  if (response.status === 200 && !(await is_failed_data(event, response))) {
    response.headers.set('cache-control', browser_cache);
    response.headers.set('cloudflare-cdn-cache-control', edge_cache);
  }
  if (response.status === 503) {
    response.headers.set('retry-after', retry_after);
  }
  return response;
};

// Checks if a data request failed. Its failure is inside a 200, which mustn't be cached.
async function is_failed_data(event: RequestEvent, response: Response): Promise<boolean> {
  return event.isDataRequest && (await response.clone().text()).includes('"type":"error"');
}
