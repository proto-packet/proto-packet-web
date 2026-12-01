<script lang="ts">
  import './layout.css';
  import favicon from '#lib/assets/favicon.svg';
  import Page from '#lib/page/Page.svelte';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<Page>
  {@render children()}
</Page>
