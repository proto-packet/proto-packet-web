<script lang="ts">
  import { resolve } from '$app/paths';
  import type { ResolvedPathname } from '$app/types';

  type Area = { title: string; href: ResolvedPathname; summary: string };

  // The parts of the site. A link is `/` until its page exists.
  const areas: Area[] = [
    {
      title: 'Start',
      href: resolve('/start/quick-start'),
      summary: 'A first schema, & how ProtoPacket compares to other formats.',
    },
    {
      title: 'Schema',
      href: resolve('/schema/files'),
      summary: 'The schema language: structs, messages, enums, variants, services & imports.',
    },
    {
      title: 'Format',
      href: resolve('/format/binary'),
      summary: 'The bytes of a packet, & how a value is written in JSON & YAML.',
    },
    {
      title: 'Rust',
      href: resolve('/rust/code-generation'),
      summary: 'The generated Rust code & the runtime library it uses.',
    },
  ];
</script>

<ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
  {#each areas as area (area.title)}
    <li>
      <a
        href={area.href}
        class="group block h-full rounded-2xl bg-surface p-5 ring-1 ring-border transition hover:ring-primary"
      >
        <span class="flex items-center justify-between text-lg font-bold">
          {area.title}
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          >
            <path d="M3 8h10m-4-4 4 4-4 4" />
          </svg>
        </span>
        <span class="mt-1.5 block text-sm text-pretty text-muted">{area.summary}</span>
      </a>
    </li>
  {/each}
</ul>
