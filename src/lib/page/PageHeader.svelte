<script lang="ts">
  import type { Snippet } from 'svelte';

  let { title, subtitle, children }: { title: string; subtitle?: string; children?: Snippet } = $props();
</script>

<header class="pb-4">
  <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
    <h1 class="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
    {#if subtitle}
      <p class="text-sm whitespace-nowrap text-muted tabular-nums">{subtitle}</p>
    {/if}
  </div>
  {#if children}
    <div
      class="mt-1.5 space-y-2 text-sm text-muted [&_a]:font-medium [&_a]:text-foreground [&_a]:transition-colors [&_a:hover]:text-primary"
    >
      {@render children()}
    </div>
  {/if}
</header>
