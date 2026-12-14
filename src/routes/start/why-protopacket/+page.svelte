<script lang="ts">
  import { resolve } from '$app/paths';
  import Table from '#lib/docs/Table.svelte';
  import BarTable from './BarTable.svelte';
  import Choice from './Choice.svelte';
  import {
    formats,
    formatSize,
    formatTime,
    jobs,
    machines,
    sizeNames,
    type Dataset,
    type Format,
    type Job,
    type Machine,
    type Size,
  } from './performance';
  import { sizes, times } from './results';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';

  // The kinds of data of the performance section, with what each size of it holds.
  type Kind = { id: Dataset; name: string; about: string; counts: Record<Size, string> };
  const kinds: Kind[] = [
    {
      id: 'records',
      name: 'Records',
      about: 'A list of log entries, each of 4 short strings & 3 integers.',
      counts: { small: '1 entry', medium: '100 entries', large: '10,000 entries' },
    },
    {
      id: 'documents',
      name: 'Documents',
      about: 'An order with a customer, its line items, a map of 8 strings, an enum & a variant.',
      counts: { small: '1 line item', medium: '20 line items', large: '1,000 line items' },
    },
    {
      id: 'numbers',
      name: 'Numbers',
      about: 'A list of triangles, each of 12 floats.',
      counts: { small: '100 triangles', medium: '10,000 triangles', large: '100,000 triangles' },
    },
    {
      id: 'sparse',
      name: 'Sparse Fields',
      about: 'A record of 32 optional integers, with some of them set.',
      counts: { small: '2 fields set', medium: '8 fields set', large: '32 fields set' },
    },
  ];
  const high: Kind = {
    id: 'high',
    name: 'Tag Numbers',
    about: 'The record of the sparse fields, with the tag numbers 101 to 132 in place of 1 to 32.',
    counts: kinds[3].counts,
  };

  // The kinds of data of the size table. The numbers are left out, since they're the same size in all but one format.
  const sized: Kind[] = kinds.filter((kind) => kind.id !== 'numbers');

  // The formats of the size table, with Protocol Buffers next to ProtoPacket, since it's known for its small size.
  const sizeOrder: Format[] = ['message', 'struct', 'prost', 'fb', 'capnp'];
  const sizeRows = [...formats].sort((a, b) => sizeOrder.indexOf(a.id) - sizeOrder.indexOf(b.id));

  // The rows of the table of tag numbers: a message & Protocol Buffers, each with low & high tag numbers.
  const tagRows: { format: Format; data: Dataset; name: string }[] = [
    { format: 'message', data: 'sparse', name: 'ProtoPacket, Tags 1 to 32' },
    { format: 'message', data: 'high', name: 'ProtoPacket, Tags 101 to 132' },
    { format: 'prost', data: 'sparse', name: 'Protocol Buffers, Tags 1 to 32' },
    { format: 'prost', data: 'high', name: 'Protocol Buffers, Tags 101 to 132' },
  ];

  // The x86 machines, which have a build for newer instructions.
  const x86Machines = ['intel', 'amd'] as const;

  // The machine of the switch, & for an x86 machine its build: the default one or the one for newer instructions.
  let machine: Machine = $state('intel');
  let build = $state<'default' | 'v3'>('default');
  let x86: boolean = $derived(machine === 'intel' || machine === 'amd');
  let shown: Machine = $derived(x86 && build === 'v3' ? (`${machine}-v3` as Machine) : machine);
  let name: string = $derived(machines.find((option) => option.id === machine)?.name ?? '');
  let detail: string = $derived(machines.find((option) => option.id === machine)?.detail ?? '');

  // The size of each table of times, & of the size table.
  let size: Record<Dataset, Size> = $state({
    records: 'medium',
    documents: 'medium',
    numbers: 'medium',
    sparse: 'medium',
    high: 'medium',
  });
  let sizeShown: Size = $state('medium');
  let lz4: boolean = $state(false);

  // Writes the change in the time of a ProtoPacket message with the build for newer instructions.
  // A change under 5% is in the noise of the benchmark.
  function change(x86Machine: (typeof x86Machines)[number], kind: Dataset, job: Job): string {
    const base: number | undefined = times[x86Machine][kind].medium.message?.[job];
    const newer: number | undefined = times[`${x86Machine}-v3`][kind].medium.message?.[job];
    if (base === undefined || newer === undefined) return '';
    if (Math.abs(newer - base) / base < 0.05) return 'Same';
    return newer < base
      ? `${Math.round((base / newer - 1) * 100)}% faster`
      : `${Math.round((newer / base - 1) * 100)}% slower`;
  }
</script>

<Seo
  title="Why ProtoPacket"
  description="ProtoPacket next to JSON, Protocol Buffers, FlatBuffers & Cap'n Proto: its types, performance, size, ease of use & safety, & where it falls short."
/>

<PageHeader title="Why ProtoPacket">
  <p>Where ProtoPacket is better than the formats in use today, & where it isn't yet.</p>
</PageHeader>

{#snippet sizeLine(kind: Kind)}
  <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
    <Choice label="The size of the {kind.name.toLowerCase()}" options={sizeNames} bind:value={size[kind.id]} />
    <span class="text-sm text-muted">
      {kind.counts[size[kind.id]]}, {formatSize(sizes[kind.id][size[kind.id]].message?.none ?? 0)} as a ProtoPacket message
    </span>
  </div>
{/snippet}

<Prose>
  <h2 id="types">Types</h2>
  <p>The type system is the main reason for ProtoPacket.</p>
  <div class="max-w-3xl">
    <Table>
      <thead>
        <tr>
          <th><span class="sr-only">Feature</span></th><th>ProtoPacket</th><th>Protocol Buffers</th><th>
            FlatBuffers
          </th><th>Cap'n Proto</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>8 & 16-bit integers</td><td>Yes</td><td>No</td><td>Yes</td><td>Yes</td></tr>
        <tr><td>128-bit integers</td><td>Yes</td><td>No</td><td>No</td><td>No</td></tr>
        <tr><td>Decimals, bigints and f16/f128</td><td>Yes</td><td>No</td><td>No</td><td>No</td></tr>
        <tr><td>UUIDs, dates and times</td><td>Yes</td><td>Times, as messages</td><td>No</td><td>No</td></tr>
        <tr><td>Fixed-size arrays</td><td>Yes</td><td>No</td><td>In structs</td><td>No</td></tr>
        <tr><td>Lists of lists</td><td>Yes</td><td>No</td><td>No</td><td>Yes</td></tr>
        <tr><td>Sets</td><td>Yes</td><td>No</td><td>No</td><td>No</td></tr>
        <tr><td>Map keys</td><td>Any type</td><td>Integers, bools & strings</td><td>No maps</td><td>No maps</td></tr>
        <tr><td>Optional optionals</td><td>Yes</td><td>No</td><td>No</td><td>No</td></tr>
        <tr>
          <td>Sum types</td><td>Variants, as types</td><td><code>oneof</code>, in a message</td><td>Unions</td><td>
            Unions, in a struct
          </td>
        </tr>
        <tr><td>Reads in place</td><td>Yes</td><td>No</td><td>Yes</td><td>Yes</td></tr>
      </tbody>
    </Table>
  </div>
  <ul>
    <li>
      JSON has no schema & one type of number, so a reader that takes numbers as floats loses the precision of a large
      integer.
    </li>
    <li>The <a href={resolve('/schema/types')}>types</a> page has every type of ProtoPacket.</li>
  </ul>

  <h2 id="performance">Performance</h2>
  <p>
    The time of common jobs, on each kind of data. A shorter bar is faster, & the fastest of each column is colored.
  </p>
  <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
    <Choice label="Machine" options={machines} bind:value={machine} />
    {#if x86}
      <Choice
        label="Build"
        options={[
          { id: 'default', name: 'Default Build' },
          { id: 'v3', name: 'x86-64-v3' },
        ]}
        bind:value={build}
      />
    {/if}
  </div>
  <p class="text-sm text-muted">{detail}</p>

  {#each kinds as kind (kind.id)}
    <h3 id={kind.id}>{kind.name}</h3>
    <p>{kind.about}</p>
    {@render sizeLine(kind)}
    <BarTable
      caption="The time of the {kind.name.toLowerCase()} on {name}, {kind.counts[size[kind.id]]}"
      columns={jobs}
      rows={formats.map((format) => ({
        name: format.name,
        highlight: format.highlight,
        laugh: format.id === 'prost',
        values: jobs.map((job) => times[shown][kind.id][size[kind.id]][format.id]?.[job.id]),
      }))}
      format={formatTime}
    />
  {/each}
  <ul>
    <li>
      Encode writes the values of a format's generated types to bytes. Decode checks bytes that aren't trusted, & makes
      those values from them.
    </li>
    <li>
      Read in place checks the bytes, then reads every field without decoding them. Protocol Buffers can't, so it
      decodes first.
    </li>
    <li>
      A <a href={resolve('/schema/messages')}>message</a> can change over time, like the types of the other formats. A
      <a href={resolve('/schema/structs')}>struct</a> can't, & is faster for it.
    </li>
    <li>
      The benchmark is in the repository, in
      <a href="https://github.com/proto-packet/proto-packet/tree/master/test/bench-rust">test/bench-rust</a>, with
      bincode & rkyv as well.
    </li>
  </ul>

  <h3 id="newer-instructions">Newer Instructions</h3>
  <p>
    A build for <code>x86-64-v3</code> uses the newer instructions of x86 processors, like AVX2 & BMI2, which most since
    2015 have. It's the <code>x86-64-v3</code> choice above, & the change in a medium-size ProtoPacket message:
  </p>
  <div class="max-w-3xl">
    <Table>
      <thead>
        <tr>
          <th><span class="sr-only">Machine & job</span></th>
          {#each kinds as kind (kind.id)}
            <th>{kind.name}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each x86Machines as x86Machine (x86Machine)}
          {#each jobs as job (job.id)}
            <tr>
              <td class="whitespace-nowrap">
                {machines.find((option) => option.id === x86Machine)?.name}, {job.name}
              </td>
              {#each kinds as kind (kind.id)}
                <td class="whitespace-nowrap tabular-nums">{change(x86Machine, kind.id, job.id)}</td>
              {/each}
            </tr>
          {/each}
        {/each}
      </tbody>
    </Table>
  </div>
  <ul>
    <li>
      A build for the processor it runs on, with <code>RUSTFLAGS="-C target-cpu=native"</code>, gets the same
      instructions & more.
    </li>
    <li>A change under 5% is in the noise of the benchmark.</li>
  </ul>

  <h3 id="slower">Where ProtoPacket Is Slower</h3>
  <p>
    A message finds a field of a tag number from 1 to 64 by one bit, & a field above 64 by a search, so it's slower.
    Protocol Buffers reads its fields in order, so a tag number makes little difference to it. This is the record of the
    sparse fields, with the tag numbers 101 to 132 in place of 1 to 32:
  </p>
  {@render sizeLine(high)}
  <BarTable
    caption="The time of low & high tag numbers on {name}, {high.counts[size.high]}"
    columns={jobs}
    rows={tagRows.map((row) => ({
      name: row.name,
      highlight: row.format === 'message',
      values: jobs.map((job) => times[shown][row.data][size.high][row.format]?.[job.id]),
    }))}
    format={formatTime}
    marked={false}
  />
  <ul>
    <li>
      A reader checks that every float has its one encoding, with no <code>-0.0</code> & one NaN. FlatBuffers & Cap'n Proto
      don't check floats, so they decode & read numbers faster on most of these machines.
    </li>
    <li>
      Cap'n Proto gives every field a place, like a struct, so its time doesn't grow with the fields set. With most of
      them set, it decodes faster than a message, & a struct is faster still.
    </li>
    <li>
      Protocol Buffers decodes a record with few of its fields set about as fast as a message, & faster on the AMD.
    </li>
  </ul>

  <h2 id="size">Size</h2>
  <p>The bytes of each kind of data. A shorter bar is smaller, & the smallest of each column is colored.</p>
  <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
    <Choice label="The size of the data" options={sizeNames} bind:value={sizeShown} />
    <button
      type="button"
      role="switch"
      aria-checked={lz4}
      class="inline-flex cursor-pointer items-center gap-3 text-sm font-semibold"
      onclick={() => (lz4 = !lz4)}
    >
      <span
        class="relative h-6 w-11 rounded-full transition-colors {lz4 ? 'bg-primary' : 'bg-muted/35'}"
        aria-hidden="true"
      >
        <span
          class="absolute top-1 left-1 size-4 rounded-full bg-surface shadow transition-transform {lz4
            ? 'translate-x-5'
            : ''}"
        ></span>
      </span>
      Compressed with LZ4
    </button>
  </div>
  <BarTable
    caption="The size of each kind of data{lz4 ? ', compressed with LZ4' : ''}"
    columns={sized.map((kind) => ({ name: kind.name, detail: kind.counts[sizeShown] }))}
    rows={sizeRows.map((format) => ({
      name: format.name,
      highlight: format.highlight,
      values: sized.map((kind) => sizes[kind.id][sizeShown][format.id]?.[lz4 ? 'lz4' : 'none']),
    }))}
    format={formatSize}
  />
  <ul>
    <li>
      Protocol Buffers is the smallest in most cases, since it writes an integer in as few bytes as it needs.
      ProtoPacket writes it in the bytes of its type, so it can read it in place.
    </li>
    <li>A struct has room for every one of its fields, so it's larger than a message when few of them are set.</li>
    <li>
      The numbers are {formatSize(sizes.numbers[sizeShown].message?.none ?? 0)} in every format but Protocol Buffers, which
      makes them {formatSize(sizes.numbers[sizeShown].prost?.none ?? 0)}.
    </li>
    <li>LZ4 compresses the encoded bytes quickly, for a system that wants them smaller.</li>
  </ul>

  <h2 id="evolution">Evolution</h2>
  <ul>
    <li>
      <a href={resolve('/schema/messages')}>Messages</a> evolve: a reader keeps the fields it doesn't know, & writes them
      back.
    </li>
    <li>
      <a href={resolve('/schema/structs')}>Structs</a> give higher performance: a fixed-size field is at the same place in
      every value.
    </li>
    <li>A schema has both, so each type picks the one that fits it.</li>
    <li>
      <a href={resolve('/schema/compiler#breaking-changes')}><code>packet breaking</code></a> finds the changes to a schema
      that break its readers.
    </li>
  </ul>

  <h2 id="ease-of-use">Ease of Use</h2>
  <ul>
    <li>The compiler is one command, & its errors name the rule they break.</li>
    <li>
      It formats schema files, and its language server checks, formats and navigates them in VS Code, JetBrains IDEs and
      other editors.
    </li>
    <li>The generated code has a type to build a value, & a type to read one in place.</li>
    <li>The same types read & write <a href={resolve('/format/json-yaml')}>JSON & YAML</a>.</li>
  </ul>

  <h2 id="safety">Safety</h2>
  <ul>
    <li>Every value has exactly one encoding, & readers reject anything else.</li>
    <li>A reader checks the bytes before it reads them, & a packet nests at most 64 levels.</li>
    <li>The readers are fuzzed, & the tests run under Miri, which checks the unsafe code.</li>
  </ul>

  <h2 id="maturity">Maturity</h2>
  <ul>
    <li>
      ProtoPacket is new. The compiler generates code for C, C++, C#, Go, Java, JavaScript, Kotlin, Python, Rust and
      TypeScript, and the Rust runtime is published on crates.io so far.
    </li>
    <li>Protocol Buffers and JSON have mature ecosystems in nearly every language today.</li>
    <li>Arrow and Parquet store many rows by column, for analytics. ProtoPacket stores one value at a time.</li>
  </ul>
</Prose>
