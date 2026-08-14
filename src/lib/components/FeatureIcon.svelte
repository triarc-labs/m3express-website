<script lang="ts">
  import type { Icon } from '$lib/content/icons'

  export let icon: Icon
</script>

<span class="flex h-12 w-12 items-center justify-center rounded-md bg-cyan-600">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox={icon.viewBox} class="h-6 w-6 text-white" aria-hidden="true">
    <path fill="white" d={icon.path} />
  </svg>
</span>
