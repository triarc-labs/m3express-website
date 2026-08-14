export type NavLink = {
  label: string
  href: string
}

export type SiteContent = {
  brandName: string
  logoAlt: string
  dashboardUrl: string
  contactEmail: string
  appStore: {
    apple: string
    google: string
  }
  nav: NavLink[]
  loginLabel: string
  contactLabel: string
  contactHref: string
}

export const site: SiteContent = {
  brandName: 'M3Express',
  logoAlt: 'm3express',
  dashboardUrl: 'https://m3express.ch/dashboard',
  contactEmail: 'ivan@m3express.ch',
  appStore: {
    apple: 'https://apps.apple.com/us/app/m3express/id1623207224',
    google: 'https://play.google.com/store/apps/details?id=com.triarclabs.liverit.m3express',
  },
  nav: [
    { label: 'Über uns', href: '/#features' },
    { label: 'Preise', href: '/#pricing' },
  ],
  loginLabel: 'Log in',
  contactLabel: 'Kontakt',
  contactHref: '/#contact',
}
