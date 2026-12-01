<script lang="ts">
  import { resolve } from '$app/paths';
  import type { ResolvedPathname } from '$app/types';
  import LogoMark from '#lib/page/LogoMark.svelte';
  import PageCentered from '#lib/page/PageCentered.svelte';
  import Legal from './Legal.svelte';

  // A footer link. It can point at a part of its page.
  type FooterLink = { label: string; href: ResolvedPathname; hash?: string };

  // The footer's links, in labeled columns. A link is `/` until its page exists.
  const groups: { label: string; links: FooterLink[] }[] = [
    {
      label: 'Explore',
      links: [
        { label: 'Home', href: resolve('/') },
        { label: 'Quick Start', href: resolve('/start/quick-start') },
      ],
    },
    {
      label: 'Site',
      links: [
        { label: 'About', href: resolve('/about') },
        { label: 'Contact', href: resolve('/about'), hash: '#contact' },
      ],
    },
    {
      label: 'Legal',
      links: [
        { label: 'Privacy Policy', href: resolve('/privacy') },
        { label: 'Terms of Service', href: resolve('/terms') },
      ],
    },
  ];
</script>

<footer class="bg-primary text-primary-foreground select-none">
  <PageCentered>
    <div class="py-10">
      <div class="flex flex-col gap-x-12 gap-y-8 lg:flex-row lg:justify-between">
        <div>
          <a href={resolve('/')} class="group inline-flex items-center gap-2" aria-label="ProtoPacket home">
            <LogoMark inverted class="size-7 transition-transform duration-300 ease-out group-hover:-rotate-6" />
            <span class="text-xl leading-none font-bold tracking-tight">
              Proto<span class="text-primary-foreground/70">Packet</span>
            </span>
          </a>
          <p class="mt-3 text-sm font-semibold">Language-Neutral Serialization</p>
          <p class="mt-1 text-sm text-balance">
            The docs of ProtoPacket: its schema language, binary format & code generation.
          </p>
        </div>
        <nav aria-label="Footer" class="grid grid-cols-2 gap-x-12 gap-y-6 sm:grid-cols-3">
          {#each groups as group (group.label)}
            <div>
              <h2 class="text-xs font-bold tracking-widest uppercase">{group.label}</h2>
              <ul class="mt-3 space-y-2 text-sm font-medium">
                {#each group.links as link (link.label)}
                  <li>
                    <a href="{link.href}{link.hash ?? ''}" class="tap-area underline-offset-4 hover:underline">
                      {link.label}
                    </a>
                  </li>
                {/each}
              </ul>
            </div>
          {/each}
        </nav>
      </div>
      <div class="mt-8 border-t border-primary-foreground/25 pt-6">
        <Legal />
      </div>
    </div>
  </PageCentered>
</footer>
