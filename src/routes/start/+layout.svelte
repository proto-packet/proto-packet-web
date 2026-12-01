<script lang="ts">
  import { resolve } from '$app/paths';
  import DocsLayout from '#lib/docs/DocsLayout.svelte';
  import type { DocsSection } from '#lib/docs/docs_page.ts';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  // The pages of the Start area.
  const sections: DocsSection[] = [
    {
      pages: [
        { label: 'Quick Start', href: resolve('/start/quick-start') },
        { label: 'Why ProtoPacket', href: resolve('/start/why-protopacket') },
      ],
    },
  ];
</script>

<DocsLayout label="Start" {sections}>
  {@render children()}
</DocsLayout>
