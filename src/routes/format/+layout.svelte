<script lang="ts">
  import { resolve } from '$app/paths';
  import DocsLayout from '#lib/docs/DocsLayout.svelte';
  import type { DocsSection } from '#lib/docs/docs_page.ts';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  // The pages of the Format area.
  const sections: DocsSection[] = [
    {
      pages: [
        { label: 'Binary Format', href: resolve('/format/binary') },
        { label: 'JSON & YAML', href: resolve('/format/json-yaml') },
      ],
    },
  ];
</script>

<DocsLayout label="Format" {sections}>
  {@render children()}
</DocsLayout>
