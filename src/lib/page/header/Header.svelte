<script lang="ts">
  import PageCentered from '#lib/page/PageCentered.svelte';
  import Logo from './Logo.svelte';
</script>

<!-- The blur is only for the sticky header on wider screens. -->
<header class="z-40 border-b border-border bg-surface/90 select-none sm:sticky sm:top-0 sm:backdrop-blur-md">
  <PageCentered>
    <div class="flex h-14 items-center">
      <Logo />
    </div>
  </PageCentered>
</header>
