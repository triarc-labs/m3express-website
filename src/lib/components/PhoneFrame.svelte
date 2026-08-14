<script lang="ts">
  import PlaceholderFrame from './PlaceholderFrame.svelte'
  import frame from '$lib/assets/phone-frame.svg'
</script>

<div class="relative aspect-[366/729] mx-auto max-w-[366px]">
  <div
    class="absolute inset-y-[calc(1/729*100%)] right-[calc(5/729*100%)] left-[calc(7/729*100%)] rounded-[calc(58/366*100%)/calc(58/729*100%)] shadow-2xl"
  />
  <div
    class="absolute top-[calc(23/729*100%)] left-[calc(23/366*100%)] grid h-[calc(686/729*100%)] w-[calc(318/366*100%)] transform grid-cols-1 overflow-hidden bg-gray-900"
  >
    <slot />
  </div>
  <PlaceholderFrame />
  <img src={frame} alt="" class="pointer-events-none absolute inset-0 h-full w-full" />
</div>
