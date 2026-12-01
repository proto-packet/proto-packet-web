<script lang="ts">
  import type { Snippet } from 'svelte';

  let { children }: { children: Snippet } = $props();
</script>

<div class="mx-auto w-full max-w-300 px-4">
  {@render children()}
</div>
