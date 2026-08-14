<script lang="ts">
  import Container from './Container.svelte'
  import logo from '$lib/assets/m3express-font.png'
  import { contact } from '$lib/content/contact'
  import { site } from '$lib/content/site'

  const mailtoHref = `mailto:${contact.contactEmail}`
</script>

<div class="bg-white" id="contact">
  <Container>
    <div class="py-16 grid grid-cols-1 gap-12 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-12">
      <div>
        <img src={logo} class="h-6 sm:col-span-4 w-auto" width="40" height="40" alt={site.logoAlt} />

        <div class="font-bold mt-8">{contact.companyName}</div>
        {#each contact.addressLines as line}
          <div>{line}</div>
        {/each}
      </div>
      <div class="justify-end flex flex-col">
        <div class="font-bold mt-8">{contact.contactHeading}</div>
        <div>{contact.contactPerson}</div>
        <div><a href={mailtoHref} class="underline">{contact.contactEmail}</a></div>
      </div>

      <div class="sm:col-span-2 justify-end space-x-4 flex items-end">
        {#each contact.footerLinks as link (link.href)}
          <a href={link.href}>{link.label}</a>
        {/each}
      </div>
    </div>
  </Container>
</div>
