<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import greeter from './greeter.pps?highlight';
</script>

<Seo
  title="Services"
  description="A ProtoPacket service is a list of calls, each with a request & a response: its calls & their types."
/>

<PageHeader title="Services">
  <p>A service is a list of calls, each with a request & a response.</p>
</PageHeader>

<Prose>
  <CodeBlock code={greeter} title="greeter.pps" />

  <h2 id="calls">Calls</h2>
  <ul>
    <li>A call is its name, its request type & its response type, with no tag number.</li>
    <li>A request or a response can be of any type, like a message, a struct, a number, a list or an option.</li>
    <li>The request & the response of a call are each a packet.</li>
    <li>A service only <a href={resolve('/schema/files')}>reserves</a> names, since its calls have no tag numbers.</li>
    <li>A service isn't a type, & can't be imported.</li>
  </ul>

  <p>The <a href={resolve('/format/binary')}>binary format</a> has the bytes of a packet.</p>
</Prose>
