<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import Table from '#lib/docs/Table.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import shape_json from './shape.json?highlight';
  import shape_yaml from './shape.yaml?highlight';
</script>

<Seo
  title="JSON & YAML"
  description="How a ProtoPacket value is written in JSON & YAML: its numbers, text, bytes, collections, enums, structs, messages & variants."
/>

<PageHeader title="JSON & YAML">
  <p>How a value is written in JSON & YAML.</p>
</PageHeader>

<Prose>
  <ul>
    <li>JSON & YAML write a value the same way.</li>
    <li>A value never loses precision: a number a reader could take as a float is text.</li>
    <li>A reader takes that text or a plain number.</li>
    <li>
      A message keeps the fields it doesn't know, & a variant keeps the case it doesn't know, so both are written back
      unchanged.
    </li>
  </ul>

  <h2 id="example">Example</h2>
  <p>The <code>Shape</code> of the <a href={resolve('/start/quick-start')}>Quick Start</a>, with three corners.</p>
  <CodeBlock code={shape_json} title="shape.json" />
  <CodeBlock code={shape_yaml} title="shape.yaml" />

  <h2 id="types">Types</h2>
  <Table>
    <thead>
      <tr><th>Type</th><th>JSON</th></tr>
    </thead>
    <tbody>
      <tr><td><code>bool</code></td><td><code>true</code></td></tr>
      <tr><td><code>u8</code>–<code>u32</code>, <code>i8</code>–<code>i32</code></td><td><code>1</code></td></tr>
      <tr>
        <td><code>u64</code>, <code>u128</code>, <code>i64</code>, <code>i128</code>, <code>bigint</code></td>
        <td><code>"18446744073709551615"</code></td>
      </tr>
      <tr>
        <td><code>f16</code>, <code>f32</code>, <code>f64</code></td>
        <td><code>1.5</code>, <code>"NaN"</code>, <code>"Infinity"</code>, <code>"-Infinity"</code></td>
      </tr>
      <tr>
        <td><code>f128</code></td>
        <td><code>"0.1"</code>, <code>"NaN"</code>, <code>"Infinity"</code>, <code>"-Infinity"</code></td>
      </tr>
      <tr><td><code>fixed&lt;P, S&gt;</code></td><td><code>"12.50"</code></td></tr>
      <tr><td><code>p8</code>, <code>p16</code>, <code>p32</code></td><td><code>0.5</code></td></tr>
      <tr><td><code>char</code>, <code>string</code></td><td><code>"text"</code></td></tr>
      <tr><td><code>uuid</code></td><td><code>"67e55044-10b1-426f-9247-bb680e5fe0c8"</code></td></tr>
      <tr><td><code>date</code></td><td><code>"2026-11-22"</code></td></tr>
      <tr><td><code>timeofday</code></td><td><code>"09:30:00.25"</code></td></tr>
      <tr>
        <td><code>nanotime</code>, <code>microtime</code>, <code>millitime</code>, <code>duration</code></td>
        <td><code>"1700000000000"</code></td>
      </tr>
      <tr><td><code>[]u8</code>, <code>[N]u8</code></td><td><code>"AQID"</code> (base-64)</td></tr>
      <tr><td><code>bitset</code></td><td><code>[true, false]</code></td></tr>
      <tr><td><code>[]T</code>, <code>[N]T</code>, <code>set&lt;T&gt;</code></td><td><code>[1, 2]</code></td></tr>
      <tr><td><code>map&lt;K, V&gt;</code></td><td><code>{'{"k": 1}'}</code></td></tr>
      <tr><td><code>option&lt;T&gt;</code></td><td><code>null</code> or the value</td></tr>
      <tr>
        <td><code>option&lt;option&lt;T&gt;&gt;</code>, not a struct field</td>
        <td><code>[]</code> or <code>[value]</code></td>
      </tr>
      <tr><td>enum</td><td><code>"Green"</code>, or <code>7</code> if unknown</td></tr>
      <tr><td>struct</td><td><code>{'{"x": 1, "y": 2}'}</code></td></tr>
      <tr><td>message</td><td><code>{'{"id": 1, "7": "AQID"}'}</code></td></tr>
      <tr>
        <td>variant</td>
        <td>
          <code>{'{"Circle": 5}'}</code>, <code>"Empty"</code> for a case without a value, or
          <code>{'{"7": "AQID"}'}</code> if unknown
        </td>
      </tr>
    </tbody>
  </Table>

  <h2 id="notes">Notes</h2>
  <ul>
    <li>A field or a case is by its name in the schema.</li>
    <li>A message writes its known fields in declaration order, then its unknown fields by tag number.</li>
    <li>A struct or a message leaves out an absent field.</li>
    <li>
      An unknown field or case is the text of its tag number & the base-64 of its encoded bytes. A reader that knows it
      decodes the bytes.
    </li>
    <li>
      A map key is text. An integer key, or an enum key that's unknown, is the text of its number, like
      <code>{'{"1": "10"}'}</code>.
    </li>
    <li>
      A map whose key isn't an integer, a <code>bigint</code>, a <code>fixed&lt;P, S&gt;</code>, a <code>char</code>, a
      <code>string</code>, a <code>uuid</code>, a <code>date</code>, a time or an enum is a list of
      <code>[key, value]</code> pairs.
    </li>
    <li>
      An <code>f128</code> is written as its shortest decimal text so no precision is lost, and a plain number isn't accepted
      when reading one.
    </li>
    <li>
      A <code>fixed&lt;P, S&gt;</code> is written with <code>S</code> digits after the point (and no point when
      <code>S</code> is 0). A reader accepts fewer fractional digits or an integer number.
    </li>
    <li>
      A probability is written as a number from 0 to 1, and a reader rounds to the nearest value and rejects numbers
      outside 0 to 1.
    </li>
    <li>A <code>date</code> is an ISO 8601 calendar date. A year before 0 or after 9999 has a sign.</li>
    <li>A <code>timeofday</code> is an ISO 8601 time, with a fraction of a second only when it isn't 0.</li>
    <li>A <code>box</code> doesn't change anything.</li>
  </ul>

  <h2 id="reading">Reading</h2>
  <ul>
    <li>A message's <code>null</code> field is absent, unless its type is optional.</li>
    <li>A struct's field that isn't optional can't be missing or <code>null</code>.</li>
    <li>A reader skips a field name it doesn't know, & fails on a case name it doesn't know.</li>
    <li>
      A reader takes an enum by its name, by its number, or by the text of its number, like <code>"300"</code>. It
      doesn't take <code>"0300"</code>, 0 or 65536.
    </li>
    <li>A reader takes a float written as an integer.</li>
    <li>A reader takes a known field or case by the text of its tag number & the base-64 of its bytes.</li>
    <li>
      A reader skips a key that's only digits but isn't a tag number, like <code>"09"</code> or <code>"65536"</code>.
    </li>
    <li>
      A reader rejects a repeated field or map key, a variant with no key or more than one, & an unknown tag whose value
      isn't base-64 text.
    </li>
    <li>
      A reader rejects a <code>[N]u8</code> of the wrong length, base-64 that's unpadded or not in its one form, a
      <code>date</code> not in its one form, and a finite float too large for an <code>f16</code> or an
      <code>f32</code>.
    </li>
    <li>A reader also takes at most 64 levels.</li>
  </ul>
</Prose>
