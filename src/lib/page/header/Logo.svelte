<script lang="ts">
  import { resolve } from '$app/paths';
  import LogoMark from '#lib/page/LogoMark.svelte';
</script>

<a href={resolve('/')} aria-label="ProtoPacket home" class="group inline-flex shrink-0 items-center gap-2 py-2.5">
  <LogoMark class="size-7 transition-transform duration-300 ease-out group-hover:-rotate-6" />
  <span class="text-[1.35rem] leading-none font-bold tracking-tight">
    Proto<span class="text-primary">Packet</span>
  </span>
</a>
