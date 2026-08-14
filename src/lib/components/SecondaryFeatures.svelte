<script lang="ts">
  import Container from './Container.svelte'
  import { secondaryFeatures } from '$lib/content/secondary-features'
</script>

<section id="secondary-features" aria-label={secondaryFeatures.title} class="py-20 sm:py-32 bg-gray-900">
  <Container>
    <div class="mx-auto max-w-2xl sm:text-center">
      <h2 class="text-3xl font-medium tracking-tight text-white">{secondaryFeatures.title}</h2>
      <p class="mt-2 text-lg text-gray-400">{secondaryFeatures.description}</p>
    </div>
    <ul
      class="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 text-sm sm:mt-20 sm:grid-cols-2 md:gap-y-10 lg:max-w-none lg:grid-cols-3"
    >
      {#each secondaryFeatures.features as feature (feature.name)}
        <li class="rounded-2xl bg-gray-800 p-8">
          <h3 class="font-semibold text-white">{feature.name}</h3>
          <p class="mt-2 text-gray-400">{feature.description}</p>
        </li>
      {/each}
    </ul>
  </Container>
</section>
