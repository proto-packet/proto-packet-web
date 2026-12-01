<script lang="ts">
  import PageContent from '#lib/page/PageContent.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const count = $derived(data.results.length);
</script>

<Seo
  title={data.query ? `Search: ${data.query}` : 'Search'}
  description="Search the ProtoPacket docs: the schema language, the binary format, JSON & YAML, & the Rust code."
/>

<!-- A page of results is never a search result itself. -->
<svelte:head>
  <meta name="robots" content="noindex" />
</svelte:head>

<PageContent>
  <PageHeader title="Search">
    {#if !data.query}
      <p>Search the docs with the box at the top of the page.</p>
    {:else if count === 0}
      <p>No results for “{data.query}”.</p>
    {:else}
      <p>{count === 1 ? '1 result' : `${count} results`} for “{data.query}”.</p>
    {/if}
  </PageHeader>

  {#if count > 0}
    <ol class="max-w-3xl space-y-3">
      {#each data.results as result (result.href)}
        <li>
          <a
            href={result.href}
            class="group block rounded-2xl bg-surface p-4 ring-1 ring-border transition hover:ring-primary"
          >
            <span class="text-xs font-medium text-muted">{result.area} · {result.page}</span>
            <span class="mt-1 block font-semibold transition-colors group-hover:text-primary">
              {result.heading ?? result.page}
            </span>
            <span class="mt-1 block text-sm leading-relaxed text-muted">
              {#each result.snippet as part, index (index)}
                {#if part.match}
                  <mark class="rounded-sm bg-primary/15 text-foreground">{part.text}</mark>
                {:else}
                  {part.text}
                {/if}
              {/each}
            </span>
          </a>
        </li>
      {/each}
    </ol>
  {/if}
</PageContent>
