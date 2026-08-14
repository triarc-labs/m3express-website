<script lang="ts">
  import logo from '$lib/assets/m3express-font.png'
  import Button from './Button.svelte'
  import { site } from '$lib/content/site'

  const loginHref = `${site.dashboardUrl}/login`
</script>

<header>
  <nav>
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-50 flex justify-between py-8">
      <div class="relative z-10 flex items-center gap-16">
        <a href="/" aria-label="Home" class="flex items-center space-x-3">
          <img src={logo} class="h-6 w-auto" width="40" height="40" alt={site.logoAlt} />
        </a>
        <div class="hidden lg:flex lg:gap-10">
          {#each site.nav as link (link.href)}
            <a
              href={link.href}
              class="relative -my-2 -mx-3 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors delay-150 hover:text-gray-900 hover:delay-[0ms]"
            >
              <span class="relative z-10">{link.label}</span>
            </a>
          {/each}
        </div>
      </div>
      <div class="flex items-center gap-6">
        <Button href={loginHref} variant="outline" class="hidden lg:block">{site.loginLabel}</Button>
        <Button href={site.contactHref} class="hidden lg:block">{site.contactLabel}</Button>
      </div>
    </div>
  </nav>
</header>
