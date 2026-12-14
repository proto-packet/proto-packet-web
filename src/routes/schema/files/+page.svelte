<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import Table from '#lib/docs/Table.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import imports from './imports.pps?highlight';
  import labels from './labels.pps?highlight';
  import renames from './renames.pps?highlight';
  import users from './users.pps?highlight';
</script>

<Seo
  title="Schema Files"
  description="How a ProtoPacket schema project is laid out: its files & mod paths, imports, comments, names, config & reserved statements."
/>

<PageHeader title="Schema Files">
  <p>How a schema project is laid out, & what a schema file holds.</p>
</PageHeader>

<Prose>
  <h2 id="projects">Projects</h2>
  <p>
    A schema project is a folder of <code>.pps</code> files. The compiler skips any other file. The
    <a href={resolve('/start/quick-start')}>Quick Start</a> compiles one.
  </p>
  <ul>
    <li>Each file is a mod. Its mod path is its path from the project folder, without the extension.</li>
    <li>Each folder & the name of each file is a mod name.</li>
  </ul>
  <Table>
    <thead>
      <tr><th>File</th><th>Mod Path</th></tr>
    </thead>
    <tbody>
      <tr><td><code>shapes.pps</code></td><td><code>shapes</code></td></tr>
      <tr><td><code>structs/nested.pps</code></td><td><code>structs.nested</code></td></tr>
    </tbody>
  </Table>

  <h2 id="files">Files</h2>
  <p>
    A file has its imports, then its declarations: each a <code>struct</code>, a <code>message</code>, an
    <code>enum</code>, a <code>variant</code> or a <code>service</code>.
  </p>
  <CodeBlock code={imports} title="imports.pps" />

  <h2 id="imports">Imports</h2>
  <ul>
    <li>An import names a type of another file by its mod path & its name.</li>
    <li>The type is then used by its name, or by the name after <code>as</code>.</li>
    <li>A type can also be used by its mod path & its name, with no import. (ex: <code>structs.nested.Point</code>)</li>
    <li>An import name is used once, & isn't also the name of a declaration of the file.</li>
    <li>A service can't be imported.</li>
  </ul>

  <h2 id="comments">Comments</h2>
  <ul>
    <li>A comment starts with <code>//</code> & goes to the end of the line.</li>
    <li>The generated code shows each type's declaration, with its comments, in its docs.</li>
  </ul>

  <h2 id="names">Names</h2>
  <ul>
    <li>
      A name only has the letters <code>a</code>–<code>z</code> & <code>A</code>–<code>Z</code>, the digits &
      <code>_</code>.
    </li>
    <li>A name doesn't start or end with <code>_</code>, & has no <code>__</code>.</li>
    <li>The name of a type or a case starts with an uppercase letter.</li>
    <li>The name of a field, a call or a mod starts with a lowercase letter.</li>
  </ul>

  <h2 id="config">Config</h2>
  <p>A config statement gives a generator a setting, like the name of a type in Rust.</p>
  <CodeBlock code={renames} title="renames.pps" />
  <ul>
    <li>The config of a type goes before its members. The config of a member goes in braces after it.</li>
    <li>
      A config value is <code>true</code>, <code>false</code> or a string. A string only escapes <code>\"</code> &
      <code>\\</code>.
    </li>
    <li>
      A config that no generator reads is an error. Each language generator supports <code>&lt;lang&gt;.name</code> to
      rename a type, a field, a case or a call. (ex: <code>rust.name</code>, <code>java.name</code>,
      <code>typescript.name</code>)
    </li>
  </ul>

  <h2 id="reserved">Reserved</h2>
  <p>A reserved statement keeps a tag number or a name from being used again, like those of a removed field.</p>
  <CodeBlock code={users} title="users.pps" />
  <ul>
    <li>A message, an enum, a variant or a service can reserve tag numbers & names.</li>
    <li>The reserved statements of a type go before its members.</li>
    <li>A struct can't reserve anything, since its fields are found by their place.</li>
    <li>A service only reserves names, since its calls have no tag numbers.</li>
  </ul>

  <h2 id="deprecated">Deprecated</h2>
  <p>A <code>deprecated</code> type, field, case or call is one that shouldn't be used anymore.</p>
  <CodeBlock code={labels} title="labels.pps" />
  <ul>
    <li><code>deprecated</code> goes in front of a type or a member, & doesn't change the bytes.</li>
    <li>
      The generated code marks it as deprecated in the target language. (ex: <code>#[deprecated]</code> in Rust,
      <code>@Deprecated</code> in Java, <code>[[deprecated]]</code> in C++)
    </li>
    <li>
      A field, a case or a call that uses a deprecated type gets a
      <a href={resolve('/schema/compiler')}>warning</a>, unless it or its type is deprecated too.
    </li>
  </ul>
</Prose>
