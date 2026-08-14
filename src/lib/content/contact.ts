export type FooterLink = {
  label: string
  href: string
}

export type ContactContent = {
  companyName: string
  addressLines: string[]
  contactHeading: string
  contactPerson: string
  contactEmail: string
  footerLinks: FooterLink[]
}

export const contact: ContactContent = {
  companyName: 'LIVER IT AG',
  addressLines: ['Murzelenstrasse 38', '3034 Murzelen'],
  contactHeading: 'KONTAKT',
  contactPerson: 'Ivan Böhlen',
  contactEmail: 'ivan@m3express.ch',
  footerLinks: [
    { label: 'Impressum', href: '/impressum' },
    { label: 'AGB', href: 'https://m3express.ch/dashboard/terms' },
    { label: 'Datenschutz', href: 'https://m3express.ch/dashboard/privacy' },
  ],
}
