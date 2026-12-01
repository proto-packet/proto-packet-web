<script lang="ts">
  import { resolve } from '$app/paths';
  import type { ResolvedPathname } from '$app/types';
  import { contact_email } from '#lib/page/contact.ts';
  import PageContent from '#lib/page/PageContent.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Seo from '#lib/page/Seo.svelte';

  type Area = { title: string; href: ResolvedPathname; summary: string };

  // The parts of the site.
  const areas: Area[] = [
    {
      title: 'Start',
      href: resolve('/'),
      summary: 'A first schema, & how ProtoPacket compares to other formats.',
    },
    {
      title: 'Schema',
      href: resolve('/'),
      summary: 'The schema language: structs, messages, enums, variants, services & imports.',
    },
    {
      title: 'Format',
      href: resolve('/'),
      summary: 'The bytes of a packet, & how a value is written in JSON & YAML.',
    },
    {
      title: 'Rust',
      href: resolve('/'),
      summary: 'The generated Rust code & the runtime library it uses.',
    },
  ];
</script>

<Seo title="About" description="What ProtoPacket is, what the site covers & how to reach us." />

<PageContent>
  <PageHeader title="About">
    <p class="max-w-3xl text-base">
      ProtoPacket is a language-neutral serialization framework. This site holds its docs.
    </p>
  </PageHeader>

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

  <section
    id="contact"
    class="mt-4 flex scroll-mt-20 flex-col gap-4 rounded-2xl bg-surface p-5 ring-1 ring-border md:flex-row md:items-center md:justify-between"
  >
    <div>
      <h2 class="text-lg font-bold">Contact</h2>
      <p class="mt-1.5 max-w-2xl text-sm text-muted">
        Found a mistake in the docs? Have an idea, or a bug to report? Send us an email. Rights holders can use the same
        address for copyright requests.
      </p>
    </div>
    <a
      href="mailto:{contact_email}"
      class="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90 md:self-auto"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-4"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
      {contact_email}
    </a>
  </section>
</PageContent>
