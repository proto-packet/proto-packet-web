<script lang="ts">
  import './layout.css';
  import Page from '#lib/page/Page.svelte';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<Page>
  {@render children()}
</Page>
