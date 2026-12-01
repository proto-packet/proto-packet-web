<script lang="ts">
  import { page } from '$app/state';
  import type { DocsSection } from './docs_page.ts';

  let { sections }: { sections: DocsSection[] } = $props();
</script>

<ul class="space-y-4">
  {#each sections as section, index (section.label ?? index)}
    <li>
      {#if section.label}
        <p class="mb-1 px-2.5 text-[11px] font-bold tracking-[0.08em] text-primary uppercase">{section.label}</p>
      {/if}
      <ul class="space-y-0.5">
        {#each section.pages as item (item.href)}
          {@const current = page.url.pathname === item.href}
          <li>
            <a
              href={item.href}
              aria-current={current ? 'page' : undefined}
              class="block rounded-lg px-2.5 py-1.5 text-sm transition-colors pointer-coarse:py-2.5 {current
                ? 'bg-primary/5 font-semibold text-primary'
                : 'text-muted hover:bg-primary/5 hover:text-foreground'}"
            >
              {item.label}
            </a>
          </li>
        {/each}
      </ul>
    </li>
  {/each}
</ul>
