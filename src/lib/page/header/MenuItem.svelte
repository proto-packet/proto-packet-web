<script module lang="ts">
  import type { ResolvedPathname } from '$app/types';

  type MenuLink = { label: string; href: ResolvedPathname };

  // A group of a menu's links, under its label when it has one.
  export type MenuGroup = { label?: string; items: MenuLink[] };
</script>

<script lang="ts">
  import { page } from '$app/state';
  import { fly } from 'svelte/transition';

  let {
    label,
    href,
    groups,
    active = false,
  }: {
    label: string;
    href: ResolvedPathname;
    groups: MenuGroup[];
    active?: boolean;
  } = $props();

  let open = $state(false);
  let root: HTMLLIElement | undefined = $state();
  let trigger: HTMLButtonElement | undefined = $state();

  let panel: HTMLDivElement | undefined = $state();
  let panel_shift = $state(0);

  $effect(() => {
    if (open && panel) {
      const limit = document.documentElement.clientWidth - 8;
      panel_shift = Math.min(0, limit - panel.getBoundingClientRect().right);
    } else {
      panel_shift = 0;
    }
  });

  // Whether the groups have labels, which lays the panel out in columns.
  const labeled = $derived(groups.some((group) => group.label));

  const panel_id = $derived(`menu-panel-${label.toLowerCase().replace(/\s+/g, '-')}`);

  const pill_class = $derived(
    active
      ? 'bg-primary/5 text-primary'
      : open
        ? 'bg-background text-foreground'
        : 'text-muted hover:bg-background hover:text-foreground',
  );

  let hover_opened = false;

  function on_hover(event: PointerEvent, next: boolean) {
    if (event.pointerType !== 'mouse') return;
    hover_opened = next && !open;
    open = next;
  }

  function on_toggle() {
    if (!(open && hover_opened)) open = !open;
    hover_opened = false;
  }

  function on_focus_out(event: FocusEvent) {
    // A tap has no related target, and the window handler closes for it. Closing here would drop the tap on a menu link.
    const next = event.relatedTarget as Node | null;
    if (next && !root?.contains(next)) open = false;
  }

  function on_keydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && open) {
      open = false;
      trigger?.focus();
    }
  }

  function on_window_pointer_down(event: PointerEvent) {
    if (open && !root?.contains(event.target as Node | null)) open = false;
  }
</script>

<svelte:window onpointerdown={on_window_pointer_down} />

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<li
  bind:this={root}
  class="relative"
  onpointerenter={(e) => on_hover(e, true)}
  onpointerleave={(e) => on_hover(e, false)}
  onfocusout={on_focus_out}
  onkeydown={on_keydown}
>
  <!-- A touch screen opens the menu from the whole pill. The menu's first link is the label's page. -->
  <span class="flex items-center rounded-full text-sm font-semibold transition-colors {pill_class}">
    <a
      {href}
      aria-current={active ? (page.url.pathname === href ? 'page' : 'true') : undefined}
      class="py-1.5 pl-2.5 min-[375px]:pl-3 pointer-coarse:hidden"
    >
      {label}
    </a>
    <button
      bind:this={trigger}
      type="button"
      onclick={on_toggle}
      aria-expanded={open}
      aria-controls={panel_id}
      aria-label="Open {label} menu"
      class="tap-area flex cursor-pointer items-center gap-1.5 py-2 pr-2.5 pl-1.5 pointer-coarse:py-2.5 pointer-coarse:pr-2.5 pointer-coarse:pl-2.5 min-[375px]:pointer-coarse:pr-3 min-[375px]:pointer-coarse:pl-3"
    >
      <span class="hidden pointer-coarse:inline">{label}</span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class="size-3 transition-transform duration-200 {open ? 'rotate-180' : ''}"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  </span>
  <!-- Rendered only while open. A hidden absolute panel still widens the page on phones. -->
  {#if open}
    <div
      id={panel_id}
      bind:this={panel}
      style:translate={panel_shift ? `${panel_shift}px` : undefined}
      in:fly={{ y: 4, duration: 150 }}
      class="absolute top-full left-0 z-50 pt-2"
    >
      <!-- The labeled groups flow into two columns on phones, and three on wider screens. -->
      <div
        class="rounded-xl border border-border bg-surface p-1.5 shadow-lg {labeled
          ? 'w-90 max-w-[calc(100vw-1rem)] columns-2 gap-1 sm:w-140 sm:columns-3'
          : 'w-56'}"
      >
        {#each groups as group, index (group.label ?? index)}
          <!-- Padding, not margins. A column drops the top margin of the group that starts it. -->
          <div class="break-inside-avoid {group.label ? 'pt-2 pb-2' : ''}">
            {#if group.label}
              <p
                class="mx-2.5 mb-1 border-b border-primary/20 pb-1 text-[11px] font-bold tracking-[0.08em] text-primary uppercase"
              >
                {group.label}
              </p>
            {/if}
            {#each group.items as item (item.label)}
              <a
                href={item.href}
                onclick={() => (open = false)}
                class="flex items-center rounded-lg px-2.5 py-2 text-sm font-medium text-foreground/90 transition hover:bg-primary/5 hover:text-primary pointer-coarse:py-3"
              >
                {item.label}
              </a>
            {/each}
          </div>
        {/each}
      </div>
    </div>
  {/if}
</li>
