<script lang="ts">
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import app from './app.sh?highlight';
  import install from './install.sh?highlight';
  import main from './main.rs?highlight';
  import model from './model.sh?highlight';
  import shapes from './shapes.pps?highlight';
</script>

<Seo
  title="Quick Start"
  description="Install the ProtoPacket compiler, write a schema, generate its Rust code, then encode & decode a value."
/>

<PageHeader title="Quick Start">
  <p>From a schema to Rust code that reads & writes it. It needs Rust & Cargo.</p>
</PageHeader>

<Prose>
  <h2 id="install">Install</h2>
  <p>The compiler is the <code>packet</code> command. Cargo installs it.</p>
  <CodeBlock code={install} />

  <h2 id="schema">Schema</h2>
  <p>A schema project is a folder of <code>.pps</code> files. This one has a struct & a message.</p>
  <CodeBlock code={shapes} title="schema/shapes.pps" />
  <ul>
    <li><code>Point</code> is a struct. Its fields have no tags.</li>
    <li><code>Shape</code> is a message. Each field has a tag number, & every field is optional.</li>
  </ul>

  <h2 id="code">Code</h2>
  <p>
    The compiler writes the code of a schema project to a folder of its own. Here it writes Rust into the
    <code>src</code> folder of a library crate, and <code>--lang</code> targets C, C++, C#, Go, Java, JavaScript, Kotlin,
    Python or TypeScript. The generated code depends on the runtime of the same version as the compiler.
  </p>
  <CodeBlock code={model} />
  <p>
    The compiler only writes to a folder that holds nothing but its own files, so the starter file is removed first.
  </p>

  <h2 id="use">Use</h2>
  <p>An app depends on the library crate.</p>
  <CodeBlock code={app} />
  <CodeBlock code={main} title="app/src/main.rs" />
  <ul>
    <li><code>encode_to_vec</code> writes a value to new bytes.</li>
    <li><code>decode_from_slice</code> reads every field of the bytes into a new value.</li>
    <li><code>ShapeRef</code> checks the bytes, then reads each field from them in place.</li>
  </ul>
  <p>The app prints <code>triangle</code>.</p>
</Prose>
