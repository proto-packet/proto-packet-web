<script lang="ts">
  // The site's mark, the fields of a packet laid out in rows. Inverted, it's drawn for the primary color's background.
  let { inverted = false, class: class_name = '' }: { inverted?: boolean; class?: string } = $props();
</script>

<svg viewBox="0 0 32 32" class={class_name} aria-hidden="true">
  <g class={inverted ? 'fill-primary-foreground' : 'fill-primary'}>
    <rect x="3" y="3.5" width="16" height="7" rx="2" />
    <rect x="21" y="3.5" width="8" height="7" rx="2" fill-opacity="0.55" />
    <rect x="3" y="12.5" width="8" height="7" rx="2" fill-opacity="0.55" />
    <rect x="13" y="12.5" width="16" height="7" rx="2" />
    <rect x="3" y="21.5" width="26" height="7" rx="2" />
  </g>
</svg>
