<script lang="ts" generics="T extends string">
  // A switch of a few choices, like the machine of the performance section. The chosen one has the primary color.
  let {
    label,
    options,
    value = $bindable(),
  }: { label: string; options: { id: T; name: string }[]; value: T } = $props();
</script>

<div role="group" aria-label={label} class="inline-flex flex-wrap gap-1 rounded-full bg-surface p-1 ring-1 ring-border">
  {#each options as option (option.id)}
    <button
      type="button"
      aria-pressed={value === option.id}
      class="cursor-pointer rounded-full px-3 py-1 text-sm font-semibold transition-colors {value === option.id
        ? 'bg-primary text-primary-foreground'
        : 'text-muted hover:text-foreground'}"
      onclick={() => (value = option.id)}
    >
      {option.name}
    </button>
  {/each}
</div>
