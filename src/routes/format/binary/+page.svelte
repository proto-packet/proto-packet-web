<script lang="ts">
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import arrays from './arrays.bnf?highlight';
  import enums from './enums.bnf?highlight';
  import lists from './lists.bnf?highlight';
  import maps from './maps.bnf?highlight';
  import messages from './messages.bnf?highlight';
  import optional from './optional.bnf?highlight';
  import packet from './packet.bnf?highlight';
  import scalars from './scalars.bnf?highlight';
  import structs from './structs.bnf?highlight';
  import variants from './variants.bnf?highlight';
</script>

<Seo
  title="Binary Format"
  description="The grammar of the bytes of a ProtoPacket packet: its scalars, enums, structs, messages, variants, arrays, lists, sets, maps & optional values."
/>

<PageHeader title="Binary Format">
  <p>The grammar of the bytes of a packet.</p>
</PageHeader>

<Prose>
  <h2 id="notation">Notation</h2>
  <ul>
    <li><code>a, b</code> is <code>a</code> then <code>b</code>.</li>
    <li><code>n * x</code> is <code>x</code> exactly <code>n</code> times.</li>
    <li><code>{'{ x }'}</code> is <code>x</code> any number of times.</li>
    <li><code>[ x ]</code> is <code>x</code> or no bytes.</li>
    <li><code>a | b</code> is <code>a</code> or <code>b</code>.</li>
    <li><code>ε</code> is no bytes.</li>
    <li>A rule with a type, like <code>struct(S)</code>, is the bytes of a value of that type.</li>
  </ul>

  <h2 id="rules">Rules</h2>
  <ul>
    <li>The bytes never say what type a value is, so a reader needs the schema.</li>
    <li>
      A value never stores its own length: the packet is the whole buffer, & every inner value gets its length from what
      holds it.
    </li>
    <li>Every value has exactly one encoding, & a reader rejects anything else.</li>
    <li>Every number is little-endian, there is no padding, & unused bits are 0.</li>
    <li>A <code>box</code> doesn't change the bytes.</li>
    <li>The request & the response of a call of a service are each a packet.</li>
  </ul>

  <h2 id="limits">Limits</h2>
  <ul>
    <li>A struct, a message or a variant is a level, & a packet nests at most 64 levels.</li>
    <li>
      A reader doesn't check the bytes of a field or a case it doesn't know, & they don't count toward the levels.
    </li>
    <li>
      Each of these is at most <code>u32::MAX</code> bytes: a variable-size struct, a message, a variant, a list or an array
      of variable-size elements, & the keys of a map.
    </li>
  </ul>

  <h2 id="packet">Packet</h2>
  <CodeBlock code={packet} />

  <h2 id="scalars">Scalars</h2>
  <CodeBlock code={scalars} />
  <ul>
    <li>The times have no leap seconds, & a <code>date</code> is in the proleptic Gregorian calendar.</li>
  </ul>

  <h2 id="enums">Enums</h2>
  <CodeBlock code={enums} />
  <ul>
    <li>An enum keeps a tag number that has no case, & writes it back.</li>
  </ul>

  <h2 id="structs">Structs</h2>
  <CodeBlock code={structs} />
  <ul>
    <li>
      An optional field has a presence bit, unless it is an enum or a variant, & <code>F</code> is the type in the
      <code>optional</code>. An optional <code>bool</code> has its presence bit & then its value bit.
    </li>
    <li>
      The variable-size fields are <code>string</code>, <code>bitset</code>, <code>bigint</code>, lists, sets, maps,
      messages, variants, and the structs, arrays and optional values that aren't fixed-size. An array of
      <code>bool</code> is a fixed-size field.
    </li>
    <li>A struct that holds itself is variable-size, even through a <code>box</code>.</li>
  </ul>

  <h2 id="messages">Messages</h2>
  <CodeBlock code={messages} />
  <ul>
    <li>The tags above 64 are strictly increasing, & the fields are in the order of their tags.</li>
    <li>A field of an optional type is absent, present with no value, or present with a value.</li>
  </ul>

  <h2 id="variants">Variants</h2>
  <CodeBlock code={variants} />

  <h2 id="arrays">Arrays</h2>
  <CodeBlock code={arrays} />
  <ul>
    <li><code>N</code> is from 1 to <code>u32::MAX</code>.</li>
  </ul>

  <h2 id="lists">Lists</h2>
  <CodeBlock code={lists} />
  <ul>
    <li>The elements of a set are strictly increasing in the order of their type.</li>
  </ul>

  <h2 id="maps">Maps</h2>
  <CodeBlock code={maps} />
  <ul>
    <li>The keys are strictly increasing in the order of their type.</li>
  </ul>

  <h2 id="order">Order</h2>
  <p>The order of a type, which the elements of a set & the keys of a map are in.</p>
  <ul>
    <li>A <code>bool</code> is ordered with <code>false</code> first.</li>
    <li>A number, a <code>char</code>, a <code>date</code> or a time is ordered by its value, & a NaN comes last.</li>
    <li>
      A <code>string</code> or a <code>uuid</code> is ordered by its bytes, so a <code>string</code> is in the order of its
      characters.
    </li>
    <li>A <code>bitset</code> is ordered by the first bit that differs, then by its length.</li>
    <li>A list, a set or a map is ordered by its elements or entries, & a prefix comes first.</li>
    <li>An array is ordered by its elements.</li>
    <li>A struct is ordered by its fields, in declaration order.</li>
    <li>An enum is ordered by its tag number.</li>
    <li>A message or a variant is ordered by its bytes.</li>
    <li>An absent optional value comes first.</li>
  </ul>

  <h2 id="optional-values">Optional Values</h2>
  <p>An optional value that isn't a field of a struct, whose fields have their own rules.</p>
  <CodeBlock code={optional} />
  <ul>
    <li>
      An absent value fills the place of a fixed-size value, so the optional value stays fixed-size. (ex: each element
      of a <code>[]option&lt;u32&gt;</code> is 5 bytes)
    </li>
    <li>An enum or a variant needs no presence byte, since an absent one, 0x0000 or ε, is never a value.</li>
  </ul>
</Prose>
