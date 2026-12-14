<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import Table from '#lib/docs/Table.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import orders_proto from './orders.proto?highlight';
  import orders_pps from './orders.pps?highlight';
</script>

<Seo
  title="Moving from Protocol Buffers"
  description="How the parts of a proto3 schema map to ProtoPacket: messages, scalars, collections, oneofs, enums, files, reserved & services."
/>

<PageHeader title="Moving from Protocol Buffers">
  <p>How the parts of a proto3 schema map to ProtoPacket.</p>
</PageHeader>

<Prose>
  <h2 id="example">Example</h2>
  <p>A proto3 schema of orders.</p>
  <CodeBlock code={orders_proto} title="shop/orders.proto" />
  <p>The same schema in ProtoPacket.</p>
  <CodeBlock code={orders_pps} title="shop/orders.pps" />

  <h2 id="messages">Messages</h2>
  <ul>
    <li>A message is a <a href={resolve('/schema/messages')}>message</a>.</li>
    <li>
      A field number is a tag number. A tag number is from 1 to 65,535, & a field number is from 1 to 536,870,911.
    </li>
    <li>The type of a field goes after its name, so <code>uint64 id = 1;</code> is <code>id: u64 = 1;</code>.</li>
    <li>
      Every field of a message can be absent, & a present field keeps its value, even a zero. So
      <code>optional</code> has no keyword, & a wrapper like <code>google.protobuf.UInt32Value</code> is the type itself.
    </li>
    <li><code>google.protobuf.Empty</code> is a message with no fields.</li>
    <li>A type is declared in its file, not in a message.</li>
    <li>
      A type that won't change can be a <a href={resolve('/schema/structs')}>struct</a>, whose fields are found by their
      place.
    </li>
  </ul>

  <h2 id="scalars">Scalars</h2>
  <Table>
    <thead>
      <tr><th>Protocol Buffers</th><th>ProtoPacket</th></tr>
    </thead>
    <tbody>
      <tr><td><code>double</code>, <code>float</code></td><td><code>f64</code>, <code>f32</code></td></tr>
      <tr><td><code>int32</code>, <code>sint32</code>, <code>sfixed32</code></td><td><code>i32</code></td></tr>
      <tr><td><code>int64</code>, <code>sint64</code>, <code>sfixed64</code></td><td><code>i64</code></td></tr>
      <tr><td><code>uint32</code>, <code>fixed32</code></td><td><code>u32</code></td></tr>
      <tr><td><code>uint64</code>, <code>fixed64</code></td><td><code>u64</code></td></tr>
      <tr><td><code>bool</code>, <code>string</code></td><td><code>bool</code>, <code>string</code></td></tr>
      <tr><td><code>bytes</code></td><td><code>[]u8</code></td></tr>
      <tr>
        <td><code>google.protobuf.Timestamp</code></td>
        <td><code>millitime</code>, <code>microtime</code> or <code>nanotime</code></td>
      </tr>
      <tr><td><code>google.protobuf.Duration</code></td><td><code>duration</code></td></tr>
    </tbody>
  </Table>
  <ul>
    <li>An integer is always its full size, so one type takes the place of each group of encodings.</li>
    <li>
      A <code>nanotime</code> holds the years 1677 to 2262. A <code>microtime</code> holds every year of a
      <code>Timestamp</code>, to the microsecond.
    </li>
    <li>A <code>duration</code> is at most about 292 years.</li>
    <li>The <a href={resolve('/schema/types')}>types</a> page has every type.</li>
  </ul>

  <h2 id="collections">Collections</h2>
  <ul>
    <li><code>repeated T</code> is <code>[]T</code>. A list can hold a list, like <code>[][]u32</code>.</li>
    <li><code>map&lt;K, V&gt;</code> is <code>map&lt;K, V&gt;</code>, & any type can be a key.</li>
    <li>
      <code>option&lt;T&gt;</code> can go anywhere, like in a list, & an <code>option</code> can hold an
      <code>option</code>.
    </li>
  </ul>

  <h2 id="oneofs">Oneofs</h2>
  <ul>
    <li>
      A <code>oneof</code> is a <a href={resolve('/schema/variants')}>variant</a>, which is a type of its own. Its field
      takes one tag number of the message, & each case has a tag number of the variant.
    </li>
    <li>A case can be of any type, like a list or a map.</li>
    <li>A variant can be used wherever a type can, like in a list or as a request.</li>
  </ul>

  <h2 id="enums">Enums</h2>
  <ul>
    <li>
      A proto3 enum starts with a zero value. An <a href={resolve('/schema/enums')}>enum</a>'s tag numbers start at 1, &
      an absent field is the unset value. So <code>STATUS_UNSPECIFIED</code> has no case.
    </li>
    <li>A case is in the scope of its enum, so <code>STATUS_PLACED</code> can be <code>Placed</code>.</li>
    <li>A reader keeps a tag number that has no case, & writes it back.</li>
  </ul>

  <h2 id="files">Files</h2>
  <ul>
    <li>
      A file's mod path is its path, so <code>shop/orders.pps</code> is <code>shop.orders</code>, with no
      <code>package</code>.
    </li>
    <li>
      An <a href="{resolve('/schema/files')}#imports">import</a> names a type, not a file, like
      <code>import shop.common.Money;</code>.
    </li>
    <li>A type can also be used by its mod path & its name, with no import.</li>
  </ul>

  <h2 id="reserved">Reserved</h2>
  <ul>
    <li>
      <code>reserved 4;</code> & <code>reserved "coupon";</code> are <code>reserved 4, coupon;</code>. Tag numbers,
      ranges like <code>9 to 11</code> & names go in one statement.
    </li>
    <li>A range has no <code>max</code>.</li>
  </ul>

  <h2 id="services">Services</h2>
  <ul>
    <li>
      <code>rpc Place(Order) returns (PlaceResponse);</code> is <code>place: Order returns u64;</code>. The name of a
      call starts with a lowercase letter.
    </li>
    <li>
      A request or a response can be of any type, so <code>PlaceResponse</code> isn't needed. (see
      <a href={resolve('/schema/services')}>Services</a>)
    </li>
    <li>A call has one request & one response, with no streams.</li>
  </ul>

  <h2 id="json">JSON</h2>
  <ul>
    <li>
      A field is by its name in the schema, like <code>placed_at</code>, where proto3 uses <code>placedAt</code>.
    </li>
    <li>A 64-bit integer is text in both, & so are the bytes of <code>[]u8</code>, in base-64.</li>
    <li>
      A time is the text of its number, where a proto3 <code>Timestamp</code> is RFC 3339 text. (see
      <a href={resolve('/format/json-yaml')}>JSON & YAML</a>)
    </li>
  </ul>

  <h2 id="only-in-protocol-buffers">Only in Protocol Buffers</h2>
  <ul>
    <li>Calls that stream.</li>
    <li><code>google.protobuf.Any</code>, <code>Struct</code>, <code>Value</code> and <code>FieldMask</code>.</li>
    <li>
      Custom options and <code>json_name</code>. ProtoPacket supports per-language <code>&lt;lang&gt;.name</code> configs.
    </li>
    <li>Types declared in a message.</li>
  </ul>

  <h2 id="only-in-protopacket">Only in ProtoPacket</h2>
  <ul>
    <li><a href={resolve('/schema/structs')}>Structs</a>, whose fields are found by their place.</li>
    <li>
      <code>u8</code>, <code>u16</code>, <code>i8</code>, <code>i16</code>, <code>u128</code>, <code>i128</code>,
      <code>f16</code>, <code>f128</code>, <code>fixed&lt;P, S&gt;</code>, <code>p8</code>–<code>p32</code>,
      <code>bigint</code>, <code>char</code>, <code>uuid</code>, <code>date</code>, <code>timeofday</code> and
      <code>bitset</code>.
    </li>
    <li>Fixed-size arrays, like <code>[4]u8</code>, and ordered <code>set&lt;T&gt;</code> collections.</li>
    <li>Lists of lists, & lists & maps as cases.</li>
    <li>Map keys of any type, like a float or a struct.</li>
    <li><code>option</code> anywhere, & an <code>option</code> of an <code>option</code>.</li>
    <li>Variants as types, in lists, maps & calls.</li>
    <li>Requests & responses of any type.</li>
  </ul>
</Prose>
