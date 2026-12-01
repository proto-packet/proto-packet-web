<script lang="ts">
  import { onMount } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import { resolve } from '$app/paths';
  import PageCentered from '#lib/page/PageCentered.svelte';
  import { banner, choose, send_page_view, start_analytics } from './analytics.svelte.ts';

  // The two choices share one look, so neither stands out.
  const button: string =
    'min-w-24 flex-1 cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold ring-1 ring-border ' +
    'transition-colors hover:ring-primary pointer-coarse:py-2.5 sm:flex-none';

  onMount(() => {
    void start_analytics();
  });

  // The first page view is sent when gtag.js starts.
  // A filter or a sort only changes the query of a page, so it isn't a new view.
  afterNavigate(({ type, from, to }) => {
    const same_page = from?.url.pathname === to?.url.pathname;
    if (type !== 'enter' && !same_page) send_page_view();
  });
</script>

<!-- The cookie banner. It sticks to the bottom of the screen, and stops after the footer so it never covers it. -->
{#if banner.open}
  <section
    id="cookie-banner"
    tabindex="-1"
    aria-label="Cookie Consent"
    class="sticky bottom-0 z-30 border-t border-border bg-surface/95 backdrop-blur-md focus:outline-none"
  >
    <PageCentered>
      <div class="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p class="text-sm">
          We use Google Analytics cookies to see how the site is used. See the
          <a href={resolve('/privacy')} class="font-medium text-primary hover:underline">Privacy Policy</a>.
        </p>
        <div class="flex shrink-0 gap-2">
          <button type="button" onclick={() => choose('accepted')} class={button}>Accept</button>
          <button type="button" onclick={() => choose('rejected')} class={button}>Reject</button>
        </div>
      </div>
    </PageCentered>
  </section>
{/if}
