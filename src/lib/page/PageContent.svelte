<script lang="ts">
  import type { Snippet } from 'svelte';
  import PageCentered from './PageCentered.svelte';

  let { children }: { children: Snippet } = $props();
</script>

<PageCentered>
  <div class="pt-2 pb-16 sm:pt-3">
    {@render children()}
  </div>
</PageCentered>
