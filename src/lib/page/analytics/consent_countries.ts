// The countries whose visitors must accept the analytics cookies before any are set: the eurozone. They're Cloudflare's
// country codes.
const consent_countries: Set<string> = new Set(
  [
    // The eurozone.
    'AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK',
    // The parts of the eurozone with codes of their own.
    'AX GF GP MF MQ RE YT',
  ].flatMap((group) => group.split(' ')),
);

// The codes Cloudflare gives when it doesn't know the country. T1 is Tor.
const unknown_countries: Set<string> = new Set(['XX', 'T1']);

// Checks if a visitor from the country must consent first. An unknown country needs consent.
export function needs_consent(country: string | undefined): boolean {
  return country === undefined || unknown_countries.has(country) || consent_countries.has(country);
}
