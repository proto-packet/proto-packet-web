<script lang="ts">
  // A block of code from a file imported with `?highlight`. Its title is often the file's name.
  let { code, title }: { code: string; title?: string } = $props();
</script>

<figure class="overflow-hidden rounded-xl bg-surface ring-1 ring-border">
  {#if title}
    <figcaption class="border-b border-border px-4 py-2 font-mono text-xs text-muted">{title}</figcaption>
  {/if}
  <div
    class="font-mono text-sm leading-relaxed [&_pre]:overflow-x-auto [&_pre]:px-4 [&_pre]:py-3 [&_pre:focus-visible]:outline-2 [&_pre:focus-visible]:-outline-offset-2 [&_pre:focus-visible]:outline-ring"
  >
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- the html is highlighted from the site's own code files -->
    {@html code}
  </div>
</figure>
