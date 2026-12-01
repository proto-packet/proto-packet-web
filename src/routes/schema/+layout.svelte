<script lang="ts">
  import { resolve } from '$app/paths';
  import DocsLayout from '#lib/docs/DocsLayout.svelte';
  import type { DocsSection } from '#lib/docs/docs_page.ts';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  // The pages of the Schema area.
  const sections: DocsSection[] = [
    {
      pages: [
        { label: 'Schema Files', href: resolve('/schema/files') },
        { label: 'Types', href: resolve('/schema/types') },
        { label: 'Structs', href: resolve('/schema/structs') },
        { label: 'Messages', href: resolve('/schema/messages') },
        { label: 'Enums', href: resolve('/schema/enums') },
        { label: 'Variants', href: resolve('/schema/variants') },
        { label: 'Services', href: resolve('/schema/services') },
        { label: 'Compiler', href: resolve('/schema/compiler') },
      ],
    },
  ];
</script>

<DocsLayout label="Schema" {sections}>
  {@render children()}
</DocsLayout>
