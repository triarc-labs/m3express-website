<script lang="ts">
  import Container from './Container.svelte'
  import AppStoreLink from './AppStoreLink.svelte'
  import BackgroundIllustration from './BackgroundIllustration.svelte'
  import PhoneFrame from './PhoneFrame.svelte'
  import { hero } from '$lib/content/hero'
</script>

<div class="overflow-hidden py-20 sm:py-32 lg:pb-32 xl:pb-36">
  <Container>
    <div class="lg:grid lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
      <div class="relative z-10 mx-auto max-w-2xl lg:col-span-7 lg:max-w-none lg:pt-6 xl:col-span-6">
        <h1 class="text-4xl font-medium tracking-tight text-gray-900">{hero.title}</h1>
        <p class="mt-6 text-lg text-gray-600">{hero.description}</p>
        <div class="mt-8 flex flex-wrap gap-x-6 gap-y-4">
          <AppStoreLink />
        </div>
      </div>
      <div class="relative mt-10 sm:mt-20 lg:col-span-5 lg:row-span-2 lg:mt-0 xl:col-span-6">
        <BackgroundIllustration />
        <div
          class="-mx-4 h-[680px] px-9 [mask-image:linear-gradient(to_bottom,white_20%,transparent)] sm:mx-0 lg:absolute lg:-inset-x-10 lg:-top-32 lg:-bottom-0 lg:px-0 lg:pt-10 xl:-bottom-0"
        >
          <PhoneFrame>
            <video
              autoplay
              loop
              muted
              playsinline
              aria-label={hero.video.alt}
              class="w-screen h-full absolute top-0 object-cover"
            >
              <source src={hero.video.mp4} type="video/mp4" />
              <source src={hero.video.webm} type="video/webm" />
            </video>
          </PhoneFrame>
        </div>
      </div>
    </div>
  </Container>
</div>
