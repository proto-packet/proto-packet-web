import type { Handle } from '@sveltejs/kit/hooks';

// The headers of every page. The site has no logins, so these stay simple.
const security_headers: [string, string][] = [
  ['referrer-policy', 'strict-origin-when-cross-origin'],
  ['x-content-type-options', 'nosniff'],
  ['x-frame-options', 'SAMEORIGIN'],
];

// Sets the security headers of every page.
export const handle: Handle = async ({ event, resolve }) => {
  const response = await resolve(event);
  for (const [name, value] of security_headers) {
    response.headers.set(name, value);
  }
  return response;
};
