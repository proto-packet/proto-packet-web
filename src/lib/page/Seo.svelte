<script lang="ts">
  import { page } from '$app/state';
  import { site_name, site_url } from './seo.ts';

  // A page's search and share details. The canonical url leaves out the query, so a sorted or filtered view counts as its
  // page. A page with no image shares the site's.
  let {
    title,
    description,
    image = `${site_url}/share.png`,
  }: { title: string; description: string; image?: string } = $props();

  const full_title = $derived(`${title} · ${site_name}`);
  const url = $derived(`${site_url}${page.url.pathname}`);
</script>

<svelte:head>
  <title>{full_title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <meta property="og:site_name" content={site_name} />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta property="og:image" content={image} />
</svelte:head>
