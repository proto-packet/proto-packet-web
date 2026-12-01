<script lang="ts">
  import PageCentered from '#lib/page/PageCentered.svelte';
  import Logo from './Logo.svelte';
  import Menu from './Menu.svelte';
</script>

<!-- The blur and clip are only for the sticky header on wider screens. On phones they can hide the open menu. -->
<!-- The menu gets its own row on phones, since it doesn't fit beside the logo. -->
<header
  class="z-40 border-b border-border bg-surface/90 select-none sm:sticky sm:top-0 sm:overflow-x-clip sm:backdrop-blur-md"
>
  <PageCentered>
    <div class="flex flex-wrap items-center sm:h-14 sm:flex-nowrap">
      <Logo />
      <div class="-ml-2.5 w-full pb-1.5 sm:ml-4 sm:w-auto sm:pb-0">
        <Menu />
      </div>
    </div>
  </PageCentered>
</header>
