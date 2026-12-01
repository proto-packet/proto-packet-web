<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import PageCentered from '#lib/page/PageCentered.svelte';
  import { site_name } from '#lib/page/seo.ts';

  const action: string =
    'mt-8 cursor-pointer rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90';

  const not_found = $derived(page.status === 404);
  // The data service is down or unreachable. The page itself is fine, so trying again can work.
  const unavailable = $derived(page.status === 503);
  const title = $derived.by(() => {
    if (not_found) return 'Page Not Found';
    return unavailable ? 'Temporarily Unavailable' : 'Something Went Wrong';
  });
</script>

<svelte:head>
  <title>{title} · {site_name}</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<PageCentered>
  <div class="flex flex-col items-center py-24 text-center">
    <p class="font-mono text-sm font-semibold tracking-widest text-muted">{page.status}</p>
    <h1 class="mt-2 text-3xl font-bold tracking-tight">{title}</h1>
    <p class="mt-3 max-w-md text-muted">
      {#if not_found}
        The page you are looking for does not exist. It may have moved, or the link may be wrong.
      {:else if unavailable}
        The data behind this page can't be reached right now. Please try again in a moment.
      {:else}
        An unexpected error occurred. Please try again in a moment.
      {/if}
    </p>
    {#if unavailable}
      <button type="button" onclick={() => location.reload()} class={action}>Try Again</button>
    {:else}
      <a href={resolve('/')} class={action}>Home</a>
    {/if}
  </div>
</PageCentered>
