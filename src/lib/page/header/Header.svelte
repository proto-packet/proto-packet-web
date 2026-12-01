<script lang="ts">
  import PageCentered from '#lib/page/PageCentered.svelte';
  import Logo from './Logo.svelte';
  import Menu from './Menu.svelte';
  import Search from './Search.svelte';
</script>

<!-- The blur and clip are only for the sticky header on wide screens. On smaller ones they can hide the open menu. -->
<!-- The menu gets its own row below the logo & the search box, until all three fit on one row. -->
<header
  class="z-40 border-b border-border bg-surface/90 select-none lg:sticky lg:top-0 lg:overflow-x-clip lg:backdrop-blur-md"
>
  <PageCentered>
    <div class="flex flex-wrap items-center lg:h-14 lg:flex-nowrap">
      <Logo />
      <div class="order-last -ml-2.5 w-full pb-1.5 lg:order-none lg:ml-4 lg:w-auto lg:pb-0">
        <Menu />
      </div>
      <div class="ml-auto min-w-0 flex-1 pl-4 sm:flex-none">
        <Search />
      </div>
    </div>
  </PageCentered>
</header>
