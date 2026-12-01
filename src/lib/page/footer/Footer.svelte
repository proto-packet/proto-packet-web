<script lang="ts">
  import PageCentered from '#lib/page/PageCentered.svelte';
  import Legal from './Legal.svelte';
</script>

<footer class="bg-primary text-primary-foreground select-none">
  <PageCentered>
    <div class="py-10">
      <p class="text-sm font-semibold">Language-Neutral Serialization</p>
      <p class="mt-1 text-sm text-balance">
        The docs of ProtoPacket: its schema language, binary format & code generation.
      </p>
      <div class="mt-8 border-t border-primary-foreground/25 pt-6">
        <Legal />
      </div>
    </div>
  </PageCentered>
</footer>
