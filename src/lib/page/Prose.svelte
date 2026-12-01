<script lang="ts">
  import type { Snippet } from 'svelte';

  // Long text, like the privacy policy. Its headings, lists and links are styled here.
  let { children }: { children: Snippet } = $props();
</script>

<div
  class="max-w-3xl space-y-4 leading-relaxed [&_a]:font-medium [&_a]:text-primary [&_a:hover]:underline [&_h2]:mb-2 [&_h2]:pt-5 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h3]:mb-1 [&_h3]:pt-1 [&_h3]:font-semibold [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:marker:text-primary"
>
  {@render children()}
</div>
