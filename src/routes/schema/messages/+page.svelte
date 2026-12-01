<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import versions from './versions.pps?highlight';
</script>

<Seo
  title="Messages"
  description="A ProtoPacket message is a list of fields that are found by their tag numbers: its fields & how it evolves."
/>

<PageHeader title="Messages">
  <p>A message is a list of fields that are found by their tag numbers.</p>
</PageHeader>

<Prose>
  <CodeBlock code={versions} title="versions.pps" />

  <h2 id="fields">Fields</h2>
  <ul>
    <li>
      A field is its name, its type & its tag number. A tag number is from 1 to 65,535, with no sign & no leading zero,
      & is used once.
    </li>
    <li>Every field is optional. An absent field takes no bytes, & a message with no fields is no bytes.</li>
    <li>
      A field of an <code>option</code> type is absent, present with no value, or present with a value.
    </li>
    <li>The fields are written in the order of their tag numbers, whatever their order in the schema.</li>
  </ul>

  <h2 id="changes">Changes</h2>
  <ul>
    <li>
      A reader of <code>VersionOne</code> reads a <code>VersionTwo</code>. It keeps the fields it doesn't know, & writes
      them back.
    </li>
    <li>A reader of <code>VersionTwo</code> reads a <code>VersionOne</code>, whose new fields are absent.</li>
    <li>
      The tag number & the name of a removed field are <a href={resolve('/schema/files')}>reserved</a>, so they aren't
      used again.
    </li>
    <li>A field's name isn't in the bytes, so a new name only changes its JSON & YAML.</li>
  </ul>

  <p>The <a href={resolve('/format/binary')}>binary format</a> has the bytes of a message.</p>
</Prose>
