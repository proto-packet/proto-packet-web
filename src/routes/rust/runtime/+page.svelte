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
          <code>Float16</code>, <code>Float32</code>, <code>Float64</code>, <code>Float128</code>,
          <code>Fixed64</code>, <code>Fixed128</code>, <code>Probability8</code>–<code>Probability32</code>,
          <code>BigInt</code>, <code>Date</code>, <code>TimeOfDay</code>, <code>Millitime</code>,
          <code>Microtime</code>, <code>Nanotime</code>, <code>Duration</code>, <code>Bitset</code>, <code>Uuid</code>
          and the <code>Enum</code> trait.
        </td>
      </tr>
      <tr>
        <td><code>io</code></td>
        <td>
          <code>encode_to_vec</code> and <code>decode</code>, the refs and views of lists, arrays, sets, maps, bitsets
          and <code>BigIntRef</code>, the <code>Element</code> and <code>Source</code> traits, and the most levels a value
          nests.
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
          <code>Service</code>, <code>Format</code>, <code>ServiceError</code>, <code>ServiceErrorReason</code>,
          <code>Transport</code>, <code>LocalTransport</code>, <code>ClientError</code>, <code>router</code>,
          <code>authorized_router</code> and <code>Authorize</code> (with <code>axum</code>), and
          <code>HttpTransport</code> (with <code>reqwest</code>).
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
      <code>Float16</code>, <code>Float32</code>, <code>Float64</code> and <code>Float128</code> each have one
      <code>NaN</code> and no <code>-0.0</code>, since they normalize them. They are <code>Eq</code> and
      <code>Hash</code> by their bits, and <code>Ord</code> by number with <code>NaN</code> last.
    </li>
    <li>
      <code>Fixed64&lt;P, S&gt;</code> and <code>Fixed128&lt;P, S&gt;</code> store scaled integers with up to
      <code>P</code> digits, ordered by value, and convert to and from decimal text.
    </li>
    <li>
      <code>Probability8</code>, <code>Probability16</code> and <code>Probability32</code> represent
      <code>n / MAX</code>
      from 0 to 1, clamping conversions from <code>f64</code> to that range.
    </li>
    <li>
      <code>BigInt</code> stores its minimal little-endian two's complement bytes directly, and borrows as
      <code>BigIntRef</code>.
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
        <td><code>std</code></td>
        <td>
          The standard library, on by default. Disable default features for <code>no_std</code> with <code>alloc</code>.
        </td>
      </tr>
      <tr>
        <td><code>serde</code></td>
        <td>
          <code>std</code>, the <code>serial</code> module, and serde for the runtime's types, which code generated with
          <code>--serde</code> needs.
        </td>
      </tr>
      <tr>
        <td><code>json</code></td>
        <td><code>serde</code>, and JSON requests and responses for services, with floats read exactly.</td>
      </tr>
      <tr>
        <td><code>axum</code></td>
        <td>
          <code>std</code>, <code>service::router</code>, <code>service::authorized_router</code>,
          <code>service::Authorize</code>, and <code>ServiceError</code> as an axum response.
        </td>
      </tr>
      <tr>
        <td><code>reqwest</code></td>
        <td><code>std</code>, and <code>service::HttpTransport</code>, which calls services over HTTP.</td>
      </tr>
    </tbody>
  </Table>
  <p>Only <code>std</code> is on by default.</p>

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
    <li>
      Use <code>authorized_router</code> with an <code>Authorize</code> implementation to authenticate requests and pass a
      context value to each call before the request body is decoded.
    </li>
    <li>
      Generated clients call a service in-process with <code>LocalTransport</code> or over HTTP with
      <code>HttpTransport</code> (requiring the <code>reqwest</code> feature), in either binary or JSON format.
    </li>
    <li>The body limit is axum's default, so a <code>DefaultBodyLimit</code> layer allows larger calls.</li>
  </ul>
  <CodeBlock code={call} />
  <p>The call prints <code>"7"</code>, since a <code>u64</code> is text in JSON.</p>
  <p>
    A call fails with a <code>ServiceError</code> of a <code>ServiceErrorReason</code>, which is an HTTP status: 400,
    401, 403, 404, 405, 408, 409, 415, 429, 500, 501, 502, 503 or 504. <code>with_message</code> adds a message.
  </p>
</Prose>
