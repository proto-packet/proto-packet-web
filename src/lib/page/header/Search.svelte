<script lang="ts">
  import { page } from '$app/state';

  // The results page shows its query here.
  const q: string = $derived(page.url.pathname === '/search' ? (page.url.searchParams.get('q') ?? '') : '');

  let input = $state<HTMLInputElement>();

  function on_keydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      // The browser would also clear a search box.
      event.preventDefault();
      input?.blur();
    }
  }

  function on_window_keydown(event: KeyboardEvent) {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target as HTMLElement | null;
    if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
    event.preventDefault();
    input?.focus();
    input?.select();
  }
</script>

<svelte:window onkeydown={on_window_keydown} />

<form
  action="/search"
  method="GET"
  role="search"
  aria-label="Site search"
  class="group relative w-full min-w-0 transition-[width] duration-300 ease-out sm:w-60 sm:focus-within:w-80"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted transition-colors group-focus-within:text-primary"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
  <input
    bind:this={input}
    type="search"
    name="q"
    value={q}
    autocomplete="off"
    placeholder="Search…"
    aria-label="Search"
    onkeydown={on_keydown}
    class="h-10 w-full rounded-lg bg-background pr-3 pl-10 text-base text-foreground ring-1 ring-border transition-shadow placeholder:text-muted focus:bg-surface focus:ring-2 focus:ring-ring/50 focus:outline-none sm:h-9 sm:pr-9 sm:text-sm"
  />
  <kbd
    aria-hidden="true"
    class="pointer-events-none absolute top-1/2 right-3 hidden h-5 -translate-y-1/2 items-center rounded border border-border bg-surface px-1.5 font-sans text-[10px] font-medium text-muted transition-opacity group-focus-within:opacity-0 sm:flex"
  >
    /
  </kbd>
</form>
