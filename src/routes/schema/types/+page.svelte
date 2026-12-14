<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import Table from '#lib/docs/Table.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import boxes from './boxes.pps?highlight';
</script>

<Seo
  title="Types"
  description="The types of ProtoPacket: its scalars, arrays, lists, maps, optional values, named types & boxes."
/>

<PageHeader title="Types">
  <p>The types of fields, cases & calls.</p>
</PageHeader>

<Prose>
  <h2 id="scalars">Scalars</h2>
  <Table>
    <thead>
      <tr><th>Type</th><th>Value</th></tr>
    </thead>
    <tbody>
      <tr><td><code>bool</code></td><td><code>true</code> or <code>false</code></td></tr>
      <tr>
        <td><code>u8</code>, <code>u16</code>, <code>u32</code>, <code>u64</code>, <code>u128</code></td>
        <td>An unsigned integer of 8 to 128 bits.</td>
      </tr>
      <tr>
        <td><code>i8</code>, <code>i16</code>, <code>i32</code>, <code>i64</code>, <code>i128</code></td>
        <td>A signed integer of 8 to 128 bits.</td>
      </tr>
      <tr>
        <td><code>f16</code>, <code>f32</code>, <code>f64</code>, <code>f128</code></td>
        <td>An IEEE 754 float, with one NaN and no -0.0.</td>
      </tr>
      <tr>
        <td><code>fixed&lt;P, S&gt;</code></td>
        <td>
          A fixed-point decimal of <code>P</code> digits (1 to 38) with <code>S</code> digits (0 to <code>P</code>)
          after the point.
        </td>
      </tr>
      <tr>
        <td><code>p8</code>, <code>p16</code>, <code>p32</code></td>
        <td>A probability from 0 to 1, stored as <code>n / MAX</code>.</td>
      </tr>
      <tr><td><code>bigint</code></td><td>A signed integer of any size.</td></tr>
      <tr><td><code>char</code></td><td>A Unicode scalar value.</td></tr>
      <tr><td><code>string</code></td><td>UTF-8 text.</td></tr>
      <tr><td><code>uuid</code></td><td>A UUID.</td></tr>
      <tr><td><code>bitset</code></td><td>A list of bits.</td></tr>
      <tr><td><code>date</code></td><td>A day, as the days since 1970-01-01.</td></tr>
      <tr>
        <td><code>timeofday</code></td>
        <td>A time of day with no date & no time zone, as the nanoseconds since midnight.</td>
      </tr>
      <tr>
        <td><code>millitime</code>, <code>microtime</code>, <code>nanotime</code></td>
        <td>A time, as the milliseconds, microseconds or nanoseconds since 1970-01-01 00:00:00 UTC.</td>
      </tr>
      <tr><td><code>duration</code></td><td>A length of time, in nanoseconds.</td></tr>
    </tbody>
  </Table>
  <p>The <a href={resolve('/format/binary')}>binary format</a> has the bytes & the rules of each.</p>

  <h2 id="collections">Collections</h2>
  <Table>
    <thead>
      <tr><th>Type</th><th>Value</th></tr>
    </thead>
    <tbody>
      <tr><td><code>[N]T</code></td><td>Exactly <code>N</code> values of <code>T</code>.</td></tr>
      <tr><td><code>[]T</code></td><td>Any number of values of <code>T</code>.</td></tr>
      <tr><td><code>set&lt;T&gt;</code></td><td>Any number of values of <code>T</code>, each at most once.</td></tr>
      <tr>
        <td><code>map&lt;K, V&gt;</code></td>
        <td>Keys of <code>K</code>, each with a value of <code>V</code>.</td>
      </tr>
      <tr><td><code>option&lt;T&gt;</code></td><td>A value of <code>T</code>, or no value.</td></tr>
    </tbody>
  </Table>
  <ul>
    <li><code>N</code> is from 1 to <code>u32::MAX</code>, with no sign & no leading zero.</li>
    <li>
      Any type can be a key or the type of a set. The keys & the values of a set are in order, & none is repeated.
    </li>
    <li>A collection can hold a collection, like <code>[2][3]u8</code> or <code>option&lt;[]string&gt;</code>.</li>
  </ul>

  <h2 id="named-types">Named Types</h2>
  <ul>
    <li>
      A struct, a message, an enum or a variant is a type, used by its name. A type of another file is
      <a href={resolve('/schema/files')}>imported</a>.
    </li>
    <li>A service isn't a type.</li>
  </ul>

  <h2 id="boxes">Boxes</h2>
  <p>A <code>box</code> holds a value apart from the type that holds it, so a type can hold itself.</p>
  <CodeBlock code={boxes} title="boxes.pps" />
  <ul>
    <li>A <code>box</code> goes once, in front of the type of a field or a case.</li>
    <li>A <code>box</code> holds a named type or an array, or an <code>option</code> of one.</li>
    <li>A <code>box</code> doesn't change the bytes.</li>
    <li>A type that holds itself needs a <code>box</code>, unless it holds itself in a list, a set or a map.</li>
    <li>
      A type that always holds itself, like a struct with a field of <code>box</code> itself, is an error, since a value of
      it never ends.
    </li>
  </ul>
</Prose>
