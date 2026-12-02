<script lang="ts">
  import type { Snippet } from 'svelte';

  // A table of a docs page, with its `thead` & `tbody` as its children. It scrolls sideways when it's wider than the page.
  // With `stack`, the cells of a row sit one above the other on phones, for a table of long names & their sentences.
  let { stack = false, children }: { stack?: boolean; children: Snippet } = $props();
</script>

<!-- A keyboard reaches it to scroll it, like a code block. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  tabindex="0"
  class="overflow-x-auto rounded-xl bg-surface ring-1 ring-border focus-visible:outline-2 focus-visible:outline-ring"
>
  <table
    class="w-full text-left text-sm [&_td]:border-t [&_td]:border-border [&_td]:px-4 [&_td]:py-2.5 [&_td]:align-top [&_th]:px-4 [&_th]:py-2.5 [&_th]:font-semibold [&_th]:whitespace-nowrap {stack
      ? 'max-sm:block max-sm:[&_tbody]:block max-sm:[&_td]:block max-sm:[&_td+td]:border-t-0 max-sm:[&_td+td]:pt-0 max-sm:[&_thead]:sr-only max-sm:[&_tr]:block max-sm:[&_tr:first-child_td]:border-t-0'
      : ''}"
  >
    {@render children()}
  </table>
</div>
