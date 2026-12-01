<script lang="ts">
  import { resolve } from '$app/paths';
  import Table from '#lib/docs/Table.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
</script>

<Seo
  title="Why ProtoPacket"
  description="ProtoPacket next to JSON, Protocol Buffers, FlatBuffers & Cap'n Proto: its types, performance, size, ease of use & safety, & where it falls short."
/>

<PageHeader title="Why ProtoPacket">
  <p>Where ProtoPacket is better than the formats in use today, & where it isn't yet.</p>
</PageHeader>

<Prose>
  <h2 id="types">Types</h2>
  <p>The type system is the main reason for ProtoPacket.</p>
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
      <tr><td>UUIDs, dates & times</td><td>Yes</td><td>Times, as messages</td><td>No</td><td>No</td></tr>
      <tr><td>Fixed-size arrays</td><td>Yes</td><td>No</td><td>In structs</td><td>No</td></tr>
      <tr><td>Lists of lists</td><td>Yes</td><td>No</td><td>No</td><td>Yes</td></tr>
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
  <ul>
    <li>
      JSON has no schema & one type of number, so a reader that takes numbers as floats loses the precision of a large
      integer.
    </li>
    <li>The <a href={resolve('/schema/types')}>types</a> page has every type of ProtoPacket.</li>
  </ul>

  <h2 id="performance">Performance</h2>
  <p>
    The nanoseconds per record of a record of mixed fields, then of a record of 12 numbers. These are first numbers,
    measured on 2026-11-05 on an M2 Max with Rust 1.97, until the benchmark is in the repository.
  </p>
  <Table>
    <thead>
      <tr><th><span class="sr-only">Format</span></th><th>Decode</th><th>Encode</th><th>Read One Field</th></tr>
    </thead>
    <tbody>
      <tr><td>ProtoPacket struct</td><td>151 / 1.3</td><td>33 / 6</td><td>47 / 0.3</td></tr>
      <tr><td>ProtoPacket message</td><td>214 / 43</td><td>82 / 42</td><td>83 / 23</td></tr>
      <tr><td>Protocol Buffers (prost)</td><td>243 / 54</td><td>66 / 39</td><td>97 / 78</td></tr>
      <tr><td>FlatBuffers</td><td>328 / 89</td><td>110 / 47</td><td>237 / 83</td></tr>
      <tr><td>Cap'n Proto</td><td>204 / 20</td><td>106 / 39</td><td>33 / 14</td></tr>
      <tr><td>JSON</td><td>528 / 262</td><td>257 / 147</td><td>351 / 238</td></tr>
    </tbody>
  </Table>
  <ul>
    <li>A read of one field checks the bytes first.</li>
    <li>A message encodes 25% slower than Protocol Buffers on the mixed record.</li>
    <li>Cap'n Proto reads one field of the mixed record faster than a struct.</li>
  </ul>

  <h2 id="size">Size</h2>
  <p>The kilobytes per 1,000 records, compressed with zstd.</p>
  <Table>
    <thead>
      <tr><th><span class="sr-only">Format</span></th><th>Mixed Fields</th><th>12 Numbers</th></tr>
    </thead>
    <tbody>
      <tr><td>ProtoPacket struct</td><td>46</td><td>27</td></tr>
      <tr><td>ProtoPacket message</td><td>49</td><td>28</td></tr>
      <tr><td>Protocol Buffers (prost)</td><td>45</td><td>31</td></tr>
    </tbody>
  </Table>
  <ul>
    <li>The sizes before compression, & the time to compress & decompress, aren't measured yet.</li>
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
  </ul>

  <h2 id="ease-of-use">Ease of Use</h2>
  <ul>
    <li>The compiler is one command, & its errors name the rule they break.</li>
    <li>The generated code has a type to build a value, & a type to read one in place.</li>
    <li>The same types read & write <a href={resolve('/format/json-yaml')}>JSON & YAML</a>.</li>
  </ul>

  <h2 id="safety">Safety</h2>
  <ul>
    <li>Every value has exactly one encoding, & readers reject anything else.</li>
    <li>A reader checks the bytes before it reads them, & a packet nests at most 64 levels.</li>
  </ul>

  <h2 id="maturity">Maturity</h2>
  <ul>
    <li>ProtoPacket is new. Rust is its one language so far.</li>
    <li>Protocol Buffers & JSON work in nearly every language today.</li>
    <li>Arrow & Parquet store many rows by column, for analytics. ProtoPacket stores one value at a time.</li>
  </ul>
</Prose>
