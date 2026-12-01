// Gets the address a path should have. It starts with one slash. (ex: `//about` is `/about`)
export function canonical_path(pathname: string): string {
  return pathname.replace(/^[/\\]+/, '/');
}
