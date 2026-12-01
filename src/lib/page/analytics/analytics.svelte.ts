import { tick } from 'svelte';
import { dev } from '$app/env';
import { GA_MEASUREMENT_ID } from '$app/env/public';
import { needs_consent } from './consent_countries.ts';

declare global {
  interface Window {
    // The queue that gtag.js reads its commands from.
    dataLayer: unknown[];
  }
}

// A visitor's answer to the cookie banner.
type Choice = 'accepted' | 'rejected';

// Where a visitor's choice is kept.
const choice_key: string = 'cookie-consent';

// The names of the cookies that Google Analytics sets.
const google_cookie: RegExp = /^(_ga|_gid|_gat|_gcl)/;

// The cookie banner. The footer's Cookie Settings opens it again.
export const banner: { open: boolean } = $state({ open: false });

// Whether gtag.js was added to the page.
let started: boolean = false;

// What had the focus when Cookie Settings opened the banner. It gets the focus back after the choice.
let opener: HTMLElement | null = null;

// Starts the analytics when the page loads. A visitor without a choice is asked first if their country needs consent.
// A saved choice wins in every country. In dev, they're off unless `?country=` tests them.
export async function start_analytics() {
  if (!GA_MEASUREMENT_ID) return;
  if (dev && !test_country()) return;
  const choice = saved_choice();
  if (choice === 'accepted') {
    start_gtag();
  } else if (choice === undefined) {
    if (needs_consent(await visitor_country())) banner.open = true;
    else start_gtag();
  }
}

// Opens the banner so the visitor can change their choice.
export async function open_cookie_settings() {
  opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  banner.open = true;
  await tick();
  document.getElementById('cookie-banner')?.focus();
}

// Saves the visitor's choice, and starts or stops the analytics to match. Stopping reloads the page, since gtag.js
// can't be removed.
export function choose(choice: Choice) {
  save_choice(choice);
  banner.open = false;
  opener?.focus();
  opener = null;
  if (choice === 'accepted') {
    start_gtag();
  } else {
    delete_google_cookies();
    if (started) {
      Reflect.set(window, `ga-disable-${GA_MEASUREMENT_ID}`, true);
      location.reload();
    }
  }
}

// Sends a page view for the page on screen. The site sends its own, since its pages change without reloading.
export function send_page_view() {
  if (started) gtag('event', 'page_view', { page_location: location.href, page_title: document.title });
}

// Adds gtag.js to the page, and sends the first page view.
function start_gtag() {
  if (started || !GA_MEASUREMENT_ID) return;
  started = true;
  window.dataLayer ??= [];
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });
  send_page_view();

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.append(script);
}

// Queues a command for gtag.js. It only reads an arguments object, not an array.
const gtag: (...args: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
};

// Gets the `?country=DE` that stands in for the visitor's country in dev.
function test_country(): string | null {
  return dev ? new URL(location.href).searchParams.get('country') : null;
}

// Gets the visitor's country from Cloudflare. In dev, `?country=DE` stands in for it.
async function visitor_country(): Promise<string | undefined> {
  const forced = test_country();
  if (forced) return forced.toUpperCase();
  try {
    const response = await fetch('/cdn-cgi/trace');
    if (!response.ok) return undefined;
    return (await response.text()).match(/^loc=(\w+)$/m)?.[1];
  } catch {
    return undefined;
  }
}

// Gets the visitor's saved choice. Blocked storage reads as no choice.
function saved_choice(): Choice | undefined {
  try {
    const value = localStorage.getItem(choice_key);
    return value === 'accepted' || value === 'rejected' ? value : undefined;
  } catch {
    return undefined;
  }
}

// Saves the visitor's choice.
function save_choice(choice: Choice) {
  try {
    localStorage.setItem(choice_key, choice);
  } catch {
    // A browser can block storage. The banner then asks again on the next visit.
  }
}

// Deletes the Google Analytics cookies. gtag.js sets them on the widest domain it can, so each parent domain is tried.
function delete_google_cookies() {
  const parts = location.hostname.split('.');
  const domains = parts.map((_, index) => `; domain=${parts.slice(index).join('.')}`);
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0];
    if (!google_cookie.test(name)) continue;
    for (const domain of ['', ...domains]) {
      document.cookie = `${name}=; max-age=0; path=/${domain}`;
    }
  }
}
