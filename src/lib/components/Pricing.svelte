<script lang="ts">
  import CheckIcon from './CheckIcon.svelte'
  import { pricing } from '$lib/content/pricing'
  import { site } from '$lib/content/site'

  const mailtoHref = `mailto:${site.contactEmail}`

  const tiers = pricing.tiers.map((tier) => ({
    ...tier,
    cardClass: tier.highlighted
      ? 'relative rounded-3xl bg-white p-8 shadow-2xl ring-1 ring-gray-900/10 sm:p-10'
      : 'rounded-3xl bg-white/60 p-8 ring-1 ring-gray-900/10 sm:mx-8 sm:rounded-t-none sm:p-10 lg:mx-0 lg:rounded-bl-none lg:rounded-tr-3xl',
    ctaClass: tier.highlighted
      ? 'mt-8 block rounded-md bg-cyan-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow hover:bg-cyan-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 sm:mt-10'
      : 'mt-8 block rounded-md px-3.5 py-2.5 text-center text-sm font-semibold text-cyan-600 ring-1 ring-inset ring-cyan-200 hover:ring-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 sm:mt-10',
  }))
</script>

<section id="pricing" aria-labelledby="pricing-title" class="bg-gray-200">
  <div class="relative isolate bg-gray-100 px-6 py-24 sm:py-32 lg:px-8">
    <div class="absolute inset-x-0 -top-3 -z-10 transform-gpu overflow-hidden px-36 blur-3xl" aria-hidden="true">
      <div
        class="mx-auto aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-cyan-600 to-[#9089fc] opacity-30"
        style="clip-path: polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"
      />
    </div>
    <div class="mx-auto max-w-2xl text-center lg:max-w-4xl">
      <h2 class="text-base font-semibold leading-7 text-cyan-600">{pricing.kicker}</h2>
      <p id="pricing-title" class="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
        {pricing.title}
      </p>
      <p class="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-gray-600">{pricing.description}</p>
    </div>
    <div
      class="mx-auto mt-16 grid max-w-lg grid-cols-1 items-center gap-y-6 sm:mt-20 sm:gap-y-0 lg:max-w-4xl lg:grid-cols-2"
    >
      {#each tiers as tier (tier.name)}
        <div class={tier.cardClass}>
          <h3 id="tier-{tier.name}" class="text-base font-semibold leading-7 text-cyan-600">{tier.name}</h3>
          <p class="mt-4 flex items-baseline gap-x-2">
            <span class="text-5xl font-bold tracking-tight text-gray-900">{tier.price}</span>
            <span class="text-base text-gray-500">{tier.interval}</span>
          </p>
          <ul class="mt-8 space-y-3 text-sm leading-6 text-gray-600 sm:mt-10">
            {#each tier.features as feature (feature)}
              <li class="flex gap-x-3">
                <CheckIcon />
                {feature}
              </li>
            {/each}
          </ul>
          <a href={mailtoHref} aria-describedby="tier-{tier.name}" class={tier.ctaClass}>{tier.ctaLabel}</a>
        </div>
      {/each}
    </div>
  </div>
</section>
