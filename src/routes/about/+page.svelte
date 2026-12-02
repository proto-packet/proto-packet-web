<script lang="ts">
  import { contact_email } from '#lib/page/contact.ts';
  import PageContent from '#lib/page/PageContent.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import AreaCards from '#lib/site/AreaCards.svelte';
</script>

<Seo title="About" description="What ProtoPacket is, what the site covers & how to reach us." />

<PageContent>
  <PageHeader title="About">
    <p class="max-w-3xl text-base">
      ProtoPacket is a language-neutral serialization framework. Its compiler & runtime are under the MIT license. This
      site holds its docs.
    </p>
  </PageHeader>

  <AreaCards />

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
