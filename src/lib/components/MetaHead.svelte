<script lang="ts">
  import type { PageMetadata } from '$lib/content/metadata'

  export let metadata: PageMetadata
</script>

<svelte:head>
  <title>{metadata.title}</title>
  <meta name="description" content={metadata.description} />
</svelte:head>
