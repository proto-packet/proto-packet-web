<script lang="ts">
  import Table from '#lib/docs/Table.svelte';

  // A table of measurements, with a bar after each value. A bar is its value over the largest value of its column.
  // A shorter bar is better, & the best value of each column has the bar of the primary color.
  // The `highlight` rows, ProtoPacket's, have a tint & a bold name, so they're easy to find.
  // It's as wide as the text, so the sentences around it line up with it.
  // Without `marked`, no value is the best, for a table that compares a format with itself.
  // A `laugh` row's value over twice the largest of the other rows is off the scale: it has a laughing face in place of
  // its bar, & the other bars are drawn without it, so their differences show.
  type Column = { name: string; detail?: string };
  type Row = { name: string; highlight: boolean; laugh?: boolean; values: (number | undefined)[] };
  let {
    caption,
    columns,
    rows,
    format,
    marked = true,
  }: {
    caption: string;
    columns: Column[];
    rows: Row[];
    format: (value: number) => string;
    marked?: boolean;
  } = $props();

  let others: number[] = $derived(
    columns.map((_, index) => Math.max(...rows.filter((row) => !row.laugh).map((row) => row.values[index] ?? 0))),
  );
  let offScale = (row: Row, index: number): boolean =>
    row.laugh === true && others[index] > 0 && (row.values[index] ?? 0) > others[index] * 2;
  let largest: number[] = $derived(
    columns.map((_, index) =>
      Math.max(...rows.filter((row) => !offScale(row, index)).map((row) => row.values[index] ?? 0)),
    ),
  );
  let best: (number | undefined)[] = $derived(
    columns.map((_, index) =>
      marked ? Math.min(...rows.map((row) => row.values[index] ?? Number.POSITIVE_INFINITY)) : undefined,
    ),
  );
</script>

<div class="max-w-3xl">
  <Table>
    <caption class="sr-only">{caption}</caption>
    <thead>
      <tr>
        <th><span class="sr-only">Format</span></th>
        {#each columns as column (column.name)}
          <th>
            {column.name}
            {#if column.detail}<span class="block text-xs font-normal text-muted">{column.detail}</span>{/if}
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as row (row.name)}
        <tr class={row.highlight ? 'bg-primary/5' : ''}>
          <td class="sm:whitespace-nowrap {row.highlight ? 'font-semibold' : ''}">{row.name}</td>
          {#each row.values as value, index (index)}
            <!-- The cell holds its screen reader text, which would get out of the scrolling table on its own. -->
            <td class="relative min-w-40">
              {#if value === undefined}
                <span class="sr-only">None</span>
              {:else}
                <div class="flex items-center gap-3">
                  <span class="w-14 shrink-0 text-right whitespace-nowrap tabular-nums">
                    {format(value)}{#if value === best[index]}<span class="sr-only">, the best</span>{/if}
                  </span>
                  {#if offScale(row, index)}
                    <span class="flex-1 leading-none" title="Off the scale" aria-hidden="true">😂</span>
                  {:else}
                    <span class="h-2 flex-1" aria-hidden="true">
                      <span
                        class="block h-full rounded-full {value === best[index] ? 'bg-primary' : 'bg-muted/35'}"
                        style:width="{Math.max((value / largest[index]) * 100, 1.5)}%"
                      ></span>
                    </span>
                  {/if}
                </div>
              {/if}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </Table>
</div>
