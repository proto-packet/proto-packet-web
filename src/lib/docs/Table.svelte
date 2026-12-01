<script lang="ts">
  import type { Snippet } from 'svelte';

  // A table of a docs page, with its `thead` & `tbody` as its children. It scrolls sideways when it's wider than the page.
  let { children }: { children: Snippet } = $props();
</script>

<!-- A keyboard reaches it to scroll it, like a code block. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  tabindex="0"
  class="overflow-x-auto rounded-xl bg-surface ring-1 ring-border focus-visible:outline-2 focus-visible:outline-ring"
>
  <table
    class="w-full text-left text-sm [&_td]:border-t [&_td]:border-border [&_td]:px-4 [&_td]:py-2.5 [&_td]:align-top [&_th]:px-4 [&_th]:py-2.5 [&_th]:font-semibold [&_th]:whitespace-nowrap"
  >
    {@render children()}
  </table>
</div>
