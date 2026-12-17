// Facts from the client's concept and the bank's EV-station inauguration brochure (Dec 2026).
// Do not add facts here without the bank's confirmation.
export const BANK = {
  nameMl: 'ശ്രീരാമകൃഷ്ണ സർവ്വീസ് സഹകരണ ബാങ്ക്',
  nameEn: 'Sreeramakrishna Service Cooperative Bank',
  short: 'SRKSCB',
  place: 'Palappuram',
  placeMl: 'പാലപ്പുറം',
  district: 'Palakkad',
  districtMl: 'പാലക്കാട്',
  state: 'Kerala',
  established: 1941,
  // Years since 1941, from the calendar (85 in 2026, matching the brochure's "about 85 years").
  years: new Date().getFullYear() - 1941,
  licence: 'P 580',
  postOffice: 'Palappuram P.O.',
  taluk: 'Ottapalam',
  grade: 'Class 1 Special Grade Bank',
  gradeMl: 'ക്ലാസ് 1 സ്പെഷ്യൽ ഗ്രേഡ് ബാങ്ക്',
  branches: 5,
  evPowerKw: 60,
  phone: '0466 2249588',
  phoneHref: 'tel:+914662249588',
  whatsapp: '8281049588',
  whatsappHref: 'https://wa.me/918281049588',
  email: 'srkscbppm@gmail.com',
  facebookName: 'Sreeramakrishna Service Co-op Bank',
  instagram: 'SRKSCB',
  // PLACEHOLDER: the bank's real internet banking address is not known yet.
  internetBankingUrl: '',
} as const

export const EV = {
  firstMl: 'സഹകരണ മേഖലയിൽ പാലക്കാട് ജില്ലയിലെ ആദ്യത്തെ സംരംഭം',
  first: 'The first EV charging station in the cooperative sector in Palakkad district',
  firstInline: 'the first EV charging station in the cooperative sector in Palakkad district',
  site: 'On the bank’s own land behind the Lakkidi branch',
  address: 'Jawahar College Road, Lakkidi Koottupatha',
  addressMl: 'ജവഹർ കോളേജ് റോഡ്, ലക്കിടി കൂട്ടുപാത',
  charger: 'Zeon',
  partners: ['Tech 7 Energy Solution', 'Zeon Electric'],
} as const

export const MANAGEMENT = [
  { name: 'N. Azees', nameMl: 'എൻ. അസീസ്', role: 'President', roleMl: 'പ്രസിഡന്റ്' },
  { name: 'Muhammad Faisal', nameMl: 'മുഹമ്മദ് ഫൈസൽ', role: 'Vice President', roleMl: 'വൈസ് പ്രസിഡന്റ്' },
  { name: 'Sheeba Menon', nameMl: 'ഷീബ മേനോൻ', role: 'Secretary', roleMl: 'സെക്രട്ടറി' },
]

export type NavItem = { to: string; en: string; ml: string }

export const NAV: NavItem[] = [
  { to: '/', en: 'Home', ml: 'ഹോം' },
  { to: '/about', en: 'About Us', ml: 'ഞങ്ങളെക്കുറിച്ച്' },
  { to: '/services', en: 'Banking Services', ml: 'സേവനങ്ങൾ' },
  { to: '/branches', en: 'Our Branches', ml: 'ശാഖകൾ' },
  { to: '/ev-charging', en: 'EV Charging', ml: 'ഇ.വി. ചാർജിംഗ്' },
  { to: '/news', en: 'News & Events', ml: 'വാർത്തകൾ' },
  { to: '/contact', en: 'Contact', ml: 'ബന്ധപ്പെടുക' },
]

export type ServiceKey = 'savings' | 'deposits' | 'loans' | 'membership' | 'ev' | 'solar'

export const SERVICES: { key: ServiceKey; ml: string; en: string; line: string; to: string }[] = [
  { key: 'savings', ml: 'സേവിംഗ്സ് അക്കൗണ്ട്', en: 'Savings account', line: 'Everyday savings for members and families.', to: '/services#savings' },
  { key: 'deposits', ml: 'നിക്ഷേപ പദ്ധതികൾ', en: 'Deposit schemes', line: 'Secure and growth-oriented savings plans.', to: '/services#deposits' },
  { key: 'loans', ml: 'വായ്പ സേവനങ്ങൾ', en: 'Loan facilities', line: 'For individuals, business and community needs.', to: '/services#loans' },
  { key: 'membership', ml: 'അംഗത്വം', en: 'Membership', line: 'Become a member of the cooperative.', to: '/services#membership' },
  { key: 'ev', ml: 'ഇ.വി. ചാർജിംഗ് സ്റ്റേഷൻ', en: 'EV charging station', line: 'Solar powered, 60 kW fast charging.', to: '/ev-charging' },
  { key: 'solar', ml: 'സൗരോർജ്ജ പദ്ധതികൾ', en: 'Solar schemes', line: 'Initiatives for sustainable local development.', to: '/services#solar' },
]

export type Branch = { name: string; nameMl?: string; address: string; phone?: string; placeholder: boolean }

export const telHref = (n: string) => `tel:+91${n.replace(/\s/g, '').replace(/^0/, '')}`

export const BRANCHES: Branch[] = [
  { name: 'Palappuram (Head Office)', nameMl: 'പാലപ്പുറം', address: 'Palappuram P.O., Palakkad, Kerala', phone: '0466 2249588', placeholder: false },
  { name: 'Lakkidi', nameMl: 'ലക്കിടി', address: 'Lakkidi', phone: '9400159588', placeholder: false },
  { name: 'Meetna', nameMl: 'മീറ്റ്ന', address: 'Meetna', phone: '9400359588', placeholder: false },
  { name: 'Lakkidi Gate', nameMl: 'ലക്കിടി ഗെയ്റ്റ്', address: 'Lakkidi Gate', phone: '9400059588', placeholder: false },
  { name: '19th Mile Evening Branch', nameMl: '19-ാം മൈൽ ഈവനിംഗ്', address: '19th Mile', phone: '8075073796', placeholder: false },
]

export type NewsItem = { kind: 'News' | 'Event'; title: string; titleMl?: string; date: string; body: string; placeholder: boolean }

export const NEWS: NewsItem[] = [
  {
    kind: 'Event',
    title: 'Inauguration of the EV charging station',
    titleMl: 'ഇ.വി. ചാർജിംഗ് സ്റ്റേഷൻ ഉദ്ഘാടനം',
    date: 'Saturday, 12 December 2026, 9:00 AM',
    body: 'Shri K. Premkumar, MLA for Ottapalam, inaugurates the bank’s 60 kW super-fast EV charging station at Jawahar College Road, Lakkidi Koottupatha: the first in the cooperative sector in Palakkad district.',
    placeholder: false,
  },
  { kind: 'News', title: 'News headline placeholder', date: 'Date to be added', body: 'Short summary of the announcement. Replace with the bank’s real news item.', placeholder: true },
  { kind: 'News', title: 'Notice placeholder', date: 'Date to be added', body: 'Use this space for circulars, holiday notices or scheme updates.', placeholder: true },
  { kind: 'Event', title: 'Community programme placeholder', date: 'Date to be added', body: 'Photos and a short write-up of a community programme go here.', placeholder: true },
]
