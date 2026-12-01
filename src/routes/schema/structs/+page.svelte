<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import labels from './labels.pps?highlight';
</script>

<Seo
  title="Structs"
  description="A ProtoPacket struct is a list of fields that are found by their place: its fields, its size & how it changes."
/>

<PageHeader title="Structs">
  <p>A struct is a list of fields that are found by their place.</p>
</PageHeader>

<Prose>
  <CodeBlock code={labels} title="labels.pps" />

  <h2 id="fields">Fields</h2>
  <ul>
    <li>A field is its name & its type, with no tag number.</li>
    <li>Every field has a value. A field of an <code>option</code> type can have no value.</li>
    <li>A field's place is in the bytes, & its name isn't.</li>
  </ul>

  <h2 id="size">Size</h2>
  <ul>
    <li>A struct whose fields are all fixed-size is fixed-size, like <code>Point</code>, which is 8 bytes.</li>
    <li>A fixed-size field is at the same place in every value of its struct, so a reader goes straight to it.</li>
    <li>
      The <code>bool</code> fields & the presence bits of the <code>option</code> fields share bytes, 8 to a byte.
    </li>
  </ul>

  <h2 id="changes">Changes</h2>
  <ul>
    <li>A change to the fields of a struct changes its bytes, so a struct can't reserve anything.</li>
    <li>
      <a href={resolve('/schema/messages')}>Messages</a> evolve, while structs give higher performance.
    </li>
  </ul>

  <p>The <a href={resolve('/format/binary')}>binary format</a> has the bytes of a struct.</p>
</Prose>
