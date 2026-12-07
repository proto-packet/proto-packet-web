<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import Table from '#lib/docs/Table.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import first from './first.pps?highlight';
  import second from './second.pps?highlight';
</script>

<Seo
  title="Changing a Schema"
  description="How a ProtoPacket schema changes from one version to the next, & what each change does to the readers of the other version, in binary, JSON & YAML."
/>

<PageHeader title="Changing a Schema">
  <p>How a schema changes from one version to the next, & what each change does to the readers of the other version.</p>
</PageHeader>

<Prose>
  <h2 id="versions">Versions</h2>
  <p>The first version of a schema of orders.</p>
  <CodeBlock code={first} title="orders.pps" />
  <p>The second version adds a field & two cases, removes two fields, renames a field & replaces a struct.</p>
  <CodeBlock code={second} title="orders.pps" />
  <p>Each part below says what the code of each version does with the data of the other.</p>

  <h2 id="adding">Adding</h2>
  <ul>
    <li>
      A new field or case takes a tag number that isn't used or reserved, like <code>notes</code>,
      <code>Delivered</code> & <code>Gift</code>.
    </li>
    <li>
      A reader of the first version keeps the new fields, the tag number of <code>Delivered</code> & the
      <code>Gift</code> case, & writes them back as they were.
    </li>
    <li>A reader of the second version reads the first version, whose new fields are absent.</li>
    <li>
      In JSON & YAML, a reader of the first version skips the <code>notes</code> field, & fails on
      <code>"Delivered"</code> & on <code>{'{"Gift": "G-1"}'}</code>. So a new case is written once every reader of JSON
      & YAML knows it.
    </li>
    <li>
      A reader of the first version that read the bytes writes what it doesn't know to JSON & YAML by its tag number,
      which a reader of the second version reads. (see <a href={resolve('/format/json-yaml')}>JSON & YAML</a>)
    </li>
  </ul>

  <h2 id="removing">Removing</h2>
  <ul>
    <li>
      The tag number & the name of a removed field or case are
      <a href="{resolve('/schema/files')}#reserved">reserved</a>, so neither is used again. The second version reserves
      <code>coupon</code> & <code>items</code>.
    </li>
    <li>A field or a case with a reserved tag number or name is an error.</li>
    <li>A reader of the second version keeps a removed field or case it reads, & writes it back.</li>
    <li>In JSON & YAML, it skips a removed field, & fails on a removed case.</li>
  </ul>

  <h2 id="renaming">Renaming</h2>
  <ul>
    <li>
      A name isn't in the bytes. The second version renames <code>customer</code> to <code>buyer</code>, & each version
      reads the other's field.
    </li>
    <li>
      In JSON & YAML, a field or a case is by its name. A reader of the second version skips a <code>customer</code>
      field, & a reader fails on a case name it doesn't know.
    </li>
    <li>The name of a type is in neither, so a new name only changes the code.</li>
    <li>
      <code>rust.name</code> renames a type, a field or a case in Rust only, so its JSON & YAML stay the same. (see
      <a href="{resolve('/schema/files')}#config">Config</a>)
    </li>
    <li>
      The path of a call has the mod path & the name of its service, & the name of the call. So a new name or file
      changes the path. (see <a href="{resolve('/rust/runtime')}#services">Services</a>)
    </li>
  </ul>

  <h2 id="changing-a-type">Changing a Type</h2>
  <ul>
    <li>
      A field keeps its type. A reader of the other type can fail, like on a <code>u64</code> read as a
      <code>u32</code>, or read it wrong, like an <code>i32</code> of -1 read as a <code>u32</code> of 4,294,967,295.
    </li>
    <li>A new type is a new field, with a new tag number, & the old field is removed & reserved.</li>
    <li>Until every reader knows the new field, a version can keep the old one, & a writer fills both.</li>
  </ul>

  <h2 id="structs">Structs</h2>
  <ul>
    <li>
      A <a href={resolve('/schema/structs')}>struct</a>'s fields are found by their place, so a change to its fields
      changes its bytes. A reader of the other version fails on them.
    </li>
    <li>
      So <code>Item</code> doesn't change. The second version declares <code>Line</code>, with a <code>price</code>, &
      the new <code>lines</code> field holds it.
    </li>
    <li>A struct can't reserve anything.</li>
  </ul>

  <h2 id="summary">Summary</h2>
  <p>What a reader of the other version does with the changed data.</p>
  <Table>
    <thead>
      <tr><th>Change</th><th>Binary</th><th>JSON & YAML</th></tr>
    </thead>
    <tbody>
      <tr><td>Add a field</td><td>Kept & written back</td><td>Skipped</td></tr>
      <tr><td>Add a case</td><td>Kept & written back</td><td>Fails</td></tr>
      <tr><td>Remove a field</td><td>Kept & written back</td><td>Skipped</td></tr>
      <tr><td>Remove a case</td><td>Kept & written back</td><td>Fails</td></tr>
      <tr><td>Rename a field</td><td>Read</td><td>Skipped</td></tr>
      <tr><td>Rename a case</td><td>Read</td><td>Fails</td></tr>
      <tr><td>Rename a type</td><td>Read</td><td>Read</td></tr>
      <tr><td>Change a field's type</td><td>Can fail or be read wrong</td><td>Can fail</td></tr>
      <tr><td>Change a struct</td><td>Fails</td><td>Can fail</td></tr>
    </tbody>
  </Table>
  <p>
    <code>packet breaking</code> compares two versions & reports the
    <a href={resolve('/schema/compiler#breaking-changes')}>changes that break the data</a> of the old one.
  </p>
</Prose>
