<script lang="ts">
  import type { Snippet } from 'svelte';
  import Analytics from '#lib/page/analytics/Analytics.svelte';
  import Footer from '#lib/page/footer/Footer.svelte';
  import Header from '#lib/page/header/Header.svelte';

  let { children }: { children: Snippet } = $props();
</script>

<div class="flex min-h-dvh flex-col">
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:shadow-lg focus:ring-2 focus:ring-ring"
  >
    Skip to Content
  </a>
  <Header />
  <main id="main" tabindex="-1" class="flex-1 focus:outline-none">
    {@render children()}
  </main>
  <Footer />
  <Analytics />
</div>
