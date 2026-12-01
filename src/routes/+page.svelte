<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import PageContent from '#lib/page/PageContent.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import AreaCards from '#lib/site/AreaCards.svelte';
  import shapes from './shapes.pps?highlight';

  const button: string = 'rounded-full px-5 py-2.5 text-sm font-semibold transition';
</script>

<Seo
  title="Language-Neutral Serialization"
  description="ProtoPacket is a language-neutral serialization framework. The docs cover its schema language, binary format & code generation."
/>

<PageContent>
  <section class="grid items-center gap-x-12 gap-y-8 py-8 lg:grid-cols-2 lg:py-14">
    <div>
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Proto<span class="text-primary">Packet</span></h1>
      <p class="mt-4 max-w-xl text-lg text-muted">
        A language-neutral serialization framework. A schema declares the types, & the compiler generates the code that
        reads & writes them.
      </p>
      <!-- A link is `/` until its page exists. -->
      <div class="mt-8 flex flex-wrap gap-3">
        <a href={resolve('/start/quick-start')} class="{button} bg-primary text-primary-foreground hover:opacity-90">
          Quick Start
        </a>
        <a href={resolve('/')} class="{button} bg-surface ring-1 ring-border hover:ring-primary">Why ProtoPacket</a>
      </div>
    </div>
    <div class="min-w-0">
      <CodeBlock code={shapes} title="shapes.pps" />
    </div>
  </section>

  <h2 class="mb-4 text-xl font-bold tracking-tight">The Docs</h2>
  <AreaCards />
</PageContent>
