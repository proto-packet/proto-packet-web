import type { Handle } from '@sveltejs/kit/hooks';
import { canonical_path } from '#lib/page/canonical_path.ts';

// The headers of every page. The site has no logins, so these stay simple.
const security_headers: [string, string][] = [
  ['referrer-policy', 'strict-origin-when-cross-origin'],
  ['x-content-type-options', 'nosniff'],
  ['x-frame-options', 'SAMEORIGIN'],
];

// Sends a path to the address it should have, and sets the security headers of every page.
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
  return response;
};
