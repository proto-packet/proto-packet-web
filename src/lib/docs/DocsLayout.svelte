<script lang="ts">
  import type { Snippet } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import PageCentered from '#lib/page/PageCentered.svelte';
  import DocsNav from './DocsNav.svelte';
  import DocsPager from './DocsPager.svelte';
  import type { DocsSection } from './docs_page.ts';

  // The layout of an area's docs pages: the area's pages on the side, & the previous & next pages after the content.
  let { label, sections, children }: { label: string; sections: DocsSection[]; children: Snippet } = $props();

  const pages = $derived(sections.flatMap((section) => section.pages));
  const current = $derived(pages.find((item) => item.href === page.url.pathname));

  // The list of pages on phones. It closes when a page is picked.
  let open = $state(false);

  afterNavigate(() => {
    open = false;
  });
</script>

<PageCentered>
  <div class="lg:flex lg:gap-10">
    <!-- On wider screens the area's pages stay beside the content. -->
    <nav aria-label="{label} Pages" class="hidden w-56 shrink-0 self-start pt-5 pb-8 lg:sticky lg:top-14 lg:block">
      <p class="mb-2 px-2.5 text-sm font-bold">{label}</p>
      <DocsNav {sections} />
    </nav>
    <div class="min-w-0 flex-1 pt-2 pb-16 sm:pt-3 [&_[id]]:scroll-mt-20">
      <!-- On phones the area's pages fold into a list above the content. -->
      <details bind:open class="group mb-4 rounded-xl bg-surface ring-1 ring-border lg:hidden">
        <summary
          class="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden"
        >
          <span class="min-w-0 truncate">
            {label}{#if current}<span class="font-medium text-muted">{` · ${current.label}`}</span>{/if}
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class="size-3.5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <nav aria-label="{label} Pages" class="border-t border-border p-2">
          <DocsNav {sections} />
        </nav>
      </details>
      {@render children()}
      <DocsPager {pages} />
    </div>
  </div>
</PageCentered>
