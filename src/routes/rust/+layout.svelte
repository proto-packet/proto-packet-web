<script lang="ts">
  import { resolve } from '$app/paths';
  import DocsLayout from '#lib/docs/DocsLayout.svelte';
  import type { DocsSection } from '#lib/docs/docs_page.ts';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  // The pages of the Rust area.
  const sections: DocsSection[] = [
    {
      pages: [
        { label: 'Code Generation', href: resolve('/rust/code-generation') },
        { label: 'Runtime', href: resolve('/rust/runtime') },
      ],
    },
  ];
</script>

<DocsLayout label="Rust" {sections}>
  {@render children()}
</DocsLayout>
