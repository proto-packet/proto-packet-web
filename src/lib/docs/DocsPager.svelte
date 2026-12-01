<script lang="ts">
  import { page } from '$app/state';
  import type { DocsPage } from './docs_page.ts';

  // The pages before & after the current page, in the order of its area.
  let { pages }: { pages: DocsPage[] } = $props();

  const index = $derived(pages.findIndex((item) => item.href === page.url.pathname));
  const previous = $derived(index > 0 ? pages[index - 1] : undefined);
  const next = $derived(index >= 0 && index < pages.length - 1 ? pages[index + 1] : undefined);

  const link: string = 'group block rounded-2xl bg-surface p-4 ring-1 ring-border transition hover:ring-primary';
</script>

{#if previous || next}
  <nav aria-label="Previous and Next Pages" class="mt-12 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
    {#if previous}
      <a href={previous.href} class={link}>
        <span class="text-xs font-medium text-muted">Previous</span>
        <span class="mt-1 block font-semibold transition-colors group-hover:text-primary">{previous.label}</span>
      </a>
    {/if}
    {#if next}
      <a href={next.href} class="{link} text-right sm:col-start-2">
        <span class="text-xs font-medium text-muted">Next</span>
        <span class="mt-1 block font-semibold transition-colors group-hover:text-primary">{next.label}</span>
      </a>
    {/if}
  </nav>
{/if}
