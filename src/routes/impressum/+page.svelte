<script lang="ts">
  import Container from '$lib/components/Container.svelte'
  import Contact from '$lib/components/Contact.svelte'
  import MetaHead from '$lib/components/MetaHead.svelte'
  import { impressum } from '$lib/content/impressum'
  import { pageMetadata } from '$lib/content/metadata'
</script>

<MetaHead metadata={pageMetadata.impressum} />

<Container>
  <article class="prose text-gray-500 pb-16">
    <h1>{impressum.title}</h1>

    {#each impressum.sections as section (section.heading)}
      <h2>{section.heading}</h2>
      {#each section.lines as line}
        <p>{line}</p>
      {/each}
    {/each}
  </article>
</Container>

<Contact />
