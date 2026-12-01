<script lang="ts">
  import type { Snippet } from 'svelte';

  // Long text, like the privacy policy. Its headings, lists, links and inline code are styled here.
  // Its lines keep a readable width, while its blocks, like the code blocks, can be wider.
  let { children }: { children: Snippet } = $props();
</script>

<div
  class="space-y-4 leading-relaxed [&_:not(pre)>code]:rounded-md [&_:not(pre)>code]:bg-primary/5 [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:text-[0.875em] [&_a]:font-medium [&_a]:text-primary [&_a:hover]:underline [&_h2]:mb-2 [&_h2]:pt-5 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h3]:mb-1 [&_h3]:pt-1 [&_h3]:font-semibold [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:marker:text-primary [&>:is(p,ul,ol,h2,h3)]:max-w-3xl"
>
  {@render children()}
</div>
