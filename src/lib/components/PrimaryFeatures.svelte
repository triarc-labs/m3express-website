<script lang="ts">
  import FeatureIcon from './FeatureIcon.svelte'
  import { primaryFeatures } from '$lib/content/primary-features'

  const blocks = primaryFeatures.map((feature, index) => ({
    ...feature,
    textClass:
      feature.imagePosition === 'left'
        ? 'mx-auto max-w-xl px-4 sm:px-6 lg:col-start-2 lg:mx-0 lg:max-w-none lg:py-32 lg:px-0'
        : 'mx-auto max-w-xl px-4 sm:px-6 lg:mx-0 lg:max-w-none lg:py-16 lg:px-0',
    imageWrapperClass:
      feature.imagePosition === 'left' ? 'mt-12 sm:mt-16 lg:col-start-1 lg:mt-0' : 'mt-12 sm:mt-16 lg:mt-0',
    imageInnerClass:
      feature.imagePosition === 'left'
        ? '-ml-48 pr-4 sm:pr-6 md:-ml-16 lg:relative lg:m-0 lg:h-full lg:px-0'
        : '-mr-48 pl-4 sm:pl-6 md:-mr-16 lg:relative lg:m-0 lg:h-full lg:px-0',
    imageClass:
      feature.imagePosition === 'left'
        ? 'w-full rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none'
        : 'w-full rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none',
    sectionClass: index === 0 ? 'relative' : 'relative mt-24',
  }))
</script>

<div class="relative overflow-hidden bg-white pt-16 pb-32" id="features">
  {#each blocks as block (block.title)}
    <div class={block.sectionClass}>
      <div class="lg:mx-auto lg:grid lg:max-w-7xl lg:grid-flow-col-dense lg:grid-cols-2 lg:gap-24 lg:px-8">
        <div class={block.textClass}>
          <div>
            <FeatureIcon icon={block.icon} />
            <div class="mt-6">
              <h2 class="text-3xl font-medium tracking-tight text-gray-900">{block.title}</h2>
              {#each block.paragraphs as paragraph}
                <p class="mt-4 text-lg text-gray-500">{paragraph}</p>
              {/each}
            </div>
          </div>
        </div>
        <div class={block.imageWrapperClass}>
          <div class={block.imageInnerClass}>
            <img class={block.imageClass} src={block.image} alt={block.imageAlt} />
          </div>
        </div>
      </div>
    </div>
  {/each}
</div>
