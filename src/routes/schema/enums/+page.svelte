<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import colors from './colors.pps?highlight';
</script>

<Seo
  title="Enums"
  description="A ProtoPacket enum is one of a list of cases, by its tag number: its cases, its values & how it evolves."
/>

<PageHeader title="Enums">
  <p>An enum is one of a list of cases, by its tag number.</p>
</PageHeader>

<Prose>
  <CodeBlock code={colors} title="colors.pps" />

  <h2 id="cases">Cases</h2>
  <ul>
    <li>
      A case is its name & its tag number, with no type. A tag number is from 1 to 65,535, with no sign & no leading
      zero, & is used once.
    </li>
    <li>An enum is its tag number, in 2 bytes.</li>
    <li>An enum keeps a tag number that has no case, & writes it back.</li>
    <li>An optional enum with no value is 0, which no case is, so it takes no presence bit.</li>
    <li>In JSON & YAML, a case is its name, & a tag number that has no case is its number.</li>
  </ul>

  <h2 id="changes">Changes</h2>
  <ul>
    <li>
      A reader of <code>Color</code> reads a <code>ColorTwo</code>. It keeps <code>Alpha</code> as its tag number.
    </li>
    <li>
      The tag number & the name of a removed case are <a href={resolve('/schema/files')}>reserved</a>, so they aren't
      used again.
    </li>
  </ul>

  <p>The <a href={resolve('/format/binary')}>binary format</a> has the bytes of an enum.</p>
</Prose>
