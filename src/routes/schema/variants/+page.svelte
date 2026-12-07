<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import shapes from './shapes.pps?highlight';
</script>

<Seo
  title="Variants"
  description="A ProtoPacket variant is one of a list of cases, each with a value of its type: its cases & how it evolves."
/>

<PageHeader title="Variants">
  <p>A variant is one of a list of cases, each with a value of its type.</p>
</PageHeader>

<Prose>
  <CodeBlock code={shapes} title="shapes.pps" />

  <h2 id="cases">Cases</h2>
  <ul>
    <li>
      A case is its name, its type & its tag number. A tag number is from 1 to 65,535, with no sign & no leading zero, &
      is used once.
    </li>
    <li>A case can be of any type, like an <code>option</code> or a <code>box</code>.</li>
    <li>A case without a type, like <code>Empty</code>, has no value.</li>
    <li>A variant is the tag number of its case, then the case's value.</li>
    <li>A reader keeps a case it doesn't know, & writes it back.</li>
    <li>An optional variant with no value is no bytes, which no case is, so it takes no presence bit.</li>
  </ul>

  <h2 id="changes">Changes</h2>
  <ul>
    <li>
      A reader of <code>Shape</code> reads a <code>ShapeTwo</code>. It keeps a <code>Polygon</code> as a case it doesn't know.
    </li>
    <li>
      The tag number & the name of a removed case are <a href={resolve('/schema/files')}>reserved</a>, so they aren't
      used again.
    </li>
  </ul>

  <p>The <a href={resolve('/format/binary')}>binary format</a> has the bytes of a variant.</p>
</Prose>
