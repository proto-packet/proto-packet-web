<script lang="ts">
  import type { Snippet } from 'svelte';
  import Footer from '#lib/page/footer/Footer.svelte';
  import Header from '#lib/page/header/Header.svelte';

  let { children }: { children: Snippet } = $props();
</script>

<div class="flex min-h-dvh flex-col">
  <Header />
  <main class="flex-1">
    {@render children()}
  </main>
  <Footer />
</div>
