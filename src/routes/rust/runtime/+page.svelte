<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import Table from '#lib/docs/Table.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import call from './call.sh?highlight';
  import main from './main.rs?highlight';
</script>

<Seo
  title="Runtime"
  description="The proto-packet crate that generated Rust code depends on: its modules, its types, its features & how it serves a service."
/>

<PageHeader title="Runtime">
  <p>
    The <code>proto-packet</code> crate, which the generated code depends on. Its API docs are on
    <a href="https://docs.rs/proto-packet">docs.rs</a>.
  </p>
</PageHeader>

<Prose>
  <h2 id="modules">Modules</h2>
  <Table>
    <thead>
      <tr><th>Module</th><th>What It Has</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><code>types</code></td>
        <td>
          <code>Float32</code>, <code>Float64</code>, <code>Date</code>, <code>TimeOfDay</code>, <code>Millitime</code>,
          <code>Microtime</code>, <code>Nanotime</code>, <code>Duration</code>, <code>Bitset</code>, <code>Uuid</code> &
          the <code>Enum</code> trait.
        </td>
      </tr>
      <tr>
        <td><code>io</code></td>
        <td>
          <code>encode_to_vec</code> & <code>decode</code>, the refs & views of lists, arrays, sets, maps & bitsets, the
          <code>Element</code> & <code>Source</code> traits, & the most levels a value nests.
        </td>
      </tr>
      <tr>
        <td><code>message</code></td>
        <td>
          <code>MessageRef</code>, <code>FieldRef</code> & <code>UnknownFields</code>, to read any message by its bytes.
        </td>
      </tr>
      <tr><td><code>variant</code></td><td><code>VariantRef</code>, to read any variant by its bytes.</td></tr>
      <tr>
        <td><code>build</code></td><td>
          <code>List</code>, <code>Set</code> & <code>Map</code>, the collections of builders.
        </td>
      </tr>
      <tr>
        <td><code>serial</code></td><td>
          The <code>Serial</code> trait of the serde forms, with the <code>serde</code> feature.
        </td>
      </tr>
      <tr>
        <td><code>service</code></td>
        <td>
          <code>Service</code>, <code>Format</code>, <code>ServiceError</code> & <code>ServiceErrorReason</code>, &
          <code>router</code>
          with the <code>axum</code> feature.
        </td>
      </tr>
    </tbody>
  </Table>
  <p>
    The root has <code>Error</code>, the error of reading or writing an encoded value. With the <code>serde</code>
    feature it also has the <code>serde</code> crate, which the generated code uses, so a crate of generated code doesn't
    depend on serde itself.
  </p>

  <h2 id="types">Types</h2>
  <ul>
    <li>
      A <code>Float32</code> or a <code>Float64</code> has one <code>NaN</code> & no <code>-0.0</code>, since it
      normalizes them. It's <code>Eq</code> & <code>Hash</code> by its bits, & <code>Ord</code> by number with the
      <code>NaN</code> last.
    </li>
    <li>
      A <code>Date</code> is the days since 1970-01-01, with no time zone, in the proleptic Gregorian calendar.
    </li>
    <li>A <code>TimeOfDay</code> is the nanoseconds since midnight, less than a day, with no date & no time zone.</li>
    <li>
      A <code>Millitime</code>, a <code>Microtime</code> or a <code>Nanotime</code> is the time since 1970-01-01
      00:00:00 UTC, with no leap seconds. A <code>Duration</code> is nanoseconds.
    </li>
    <li>A <code>Bitset</code> is ordered like a list of <code>bool</code> values.</li>
    <li>An enum keeps a tag number it has no case for, so every tag number is a case.</li>
    <li>
      A <code>List</code>, a <code>Set</code> or a <code>Map</code> of a builder is written straight from its sources, so
      nothing is collected first. The elements of a set & the keys of a map must already be in order.
    </li>
  </ul>

  <h2 id="features">Features</h2>
  <Table>
    <thead>
      <tr><th>Feature</th><th>Turns On</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><code>serde</code></td>
        <td>
          The <code>serial</code> module & serde for the runtime's types, which code generated with <code>--serde</code> needs.
        </td>
      </tr>
      <tr><td><code>json</code></td><td><code>serde</code>, & JSON requests & responses for services.</td></tr>
      <tr>
        <td><code>axum</code></td><td>
          <code>service::router</code>, & <code>ServiceError</code> as an axum response.
        </td>
      </tr>
    </tbody>
  </Table>
  <p>No feature is on by default.</p>

  <h2 id="services">Services</h2>
  <p>
    <code>router</code> makes an axum router of a service. This app serves the <code>Orders</code> service of the
    <a href={resolve('/rust/code-generation')}>Code Generation</a> page.
  </p>
  <CodeBlock code={main} title="server/src/main.rs" />
  <p>
    It needs <code>proto-packet</code> with the <code>axum</code> & <code>json</code> features, code generated with
    <code>--serde</code>, & the <code>axum</code> & <code>tokio</code> crates.
  </p>
  <ul>
    <li>
      Each call is a <code>POST</code> to <code>/&lbrace;name&rbrace;/&lbrace;call&rbrace;</code>, like
      <code>/shop.orders.Orders/place</code>.
    </li>
    <li>The request is the body, & so is the response.</li>
    <li>
      The <code>fmt</code> query parameter sets the format, <code>binary</code> or <code>json</code>. Without it the
      <code>Content-Type</code> sets it, <code>application/octet-stream</code> or <code>application/json</code>. Without
      either, the format is binary.
    </li>
    <li>A format that isn't supported is a 415.</li>
    <li>A call that doesn't exist is a 404, & a method other than <code>POST</code> is a 405.</li>
    <li>An error is its HTTP status, with its reason phrase & its message as the body.</li>
    <li>The body limit is axum's default, so a <code>DefaultBodyLimit</code> layer allows larger calls.</li>
  </ul>
  <CodeBlock code={call} />
  <p>The call prints <code>"7"</code>, since a <code>u64</code> is text in JSON.</p>
  <p>
    A call fails with a <code>ServiceError</code> of a <code>ServiceErrorReason</code>, which is an HTTP status: 400,
    401, 403, 404, 405, 408, 409, 415, 429, 500, 501, 502, 503 or 504. <code>with_message</code> adds a message.
  </p>
</Prose>
