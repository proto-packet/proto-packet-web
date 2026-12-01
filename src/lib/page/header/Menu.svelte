<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import type { ResolvedPathname } from '$app/types';
  import MenuItem, { type MenuGroup } from './MenuItem.svelte';

  type Menu = { label: string; href: ResolvedPathname; root: string; groups: MenuGroup[] };

  // The menus of the site's areas. A menu with labeled groups lays them out in columns. A link is `/` until its page exists.
  const menus: Menu[] = [
    {
      label: 'Start',
      href: resolve('/start/quick-start'),
      root: '/start',
      groups: [
        {
          items: [
            { label: 'Quick Start', href: resolve('/start/quick-start') },
            { label: 'Why ProtoPacket', href: resolve('/start/why-protopacket') },
            { label: 'Changing a Schema', href: resolve('/start/changing-a-schema') },
            { label: 'Moving from Protocol Buffers', href: resolve('/start/moving-from-protocol-buffers') },
          ],
        },
      ],
    },
    {
      label: 'Schema',
      href: resolve('/schema/files'),
      root: '/schema',
      groups: [
        {
          items: [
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
      ],
    },
    {
      label: 'Format',
      href: resolve('/format/binary'),
      root: '/format',
      groups: [
        {
          items: [
            { label: 'Binary Format', href: resolve('/format/binary') },
            { label: 'JSON & YAML', href: resolve('/format/json-yaml') },
          ],
        },
      ],
    },
    {
      label: 'Rust',
      href: resolve('/rust/code-generation'),
      root: '/rust',
      groups: [
        {
          items: [
            { label: 'Code Generation', href: resolve('/rust/code-generation') },
            { label: 'Runtime', href: resolve('/rust/runtime') },
          ],
        },
      ],
    },
  ];

  function is_active(root: string): boolean {
    return page.url.pathname === root || page.url.pathname.startsWith(`${root}/`);
  }
</script>

<nav aria-label="Primary" class="min-w-0">
  <ul class="flex flex-wrap items-center gap-0.5">
    {#each menus as menu (menu.label)}
      <MenuItem label={menu.label} href={menu.href} groups={menu.groups} active={is_active(menu.root)} />
    {/each}
  </ul>
</nav>
