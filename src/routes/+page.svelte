<script lang="ts">
  import Hero from '$lib/components/Hero.svelte'
  import SecondaryFeatures from '$lib/components/SecondaryFeatures.svelte'
  import PrimaryFeatures from '$lib/components/PrimaryFeatures.svelte'
  import Pricing from '$lib/components/Pricing.svelte'
  import Contact from '$lib/components/Contact.svelte'
  import MetaHead from '$lib/components/MetaHead.svelte'
  import { pageMetadata } from '$lib/content/metadata'
</script>

<MetaHead metadata={pageMetadata.home} />

<Hero />
<SecondaryFeatures />
<PrimaryFeatures />
<Pricing />
<Contact />
