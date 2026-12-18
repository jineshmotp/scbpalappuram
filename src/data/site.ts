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
  instagram: '@srkscb',
  // the bank's own pages (from the user, Dec 2026)
  facebookUrl: 'https://www.facebook.com/profile.php?id=61561538923973',
  instagramUrl: 'https://www.instagram.com/srkscb/',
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
  solarKw: 35,
  // from Zeon's "Initiate Charging" sheet at the station
  app: 'Zeon Charging',
  playStore: 'https://play.google.com/store/apps/details?id=com.namp.zeon',
  appStore: 'https://apps.apple.com/in/app/zeon-charging/id1539882735',
  helpPhone: '+91 9789 616161',
  helpHref: 'tel:+919789616161',
} as const

export const MANAGEMENT = [
  { name: 'N. Azees', nameMl: 'എൻ. അസീസ്', role: 'President', roleMl: 'പ്രസിഡന്റ്', photo: 'images/people/n-azees.webp' },
  { name: 'Muhammad Faisal', nameMl: 'മുഹമ്മദ് ഫൈസൽ', role: 'Vice President', roleMl: 'വൈസ് പ്രസിഡന്റ്', photo: '' },
  { name: 'Sheeba Menon', nameMl: 'ഷീബ മേനോൻ', role: 'Secretary', roleMl: 'സെക്രട്ടറി', photo: 'images/people/sheeba-menon.webp' },
]

// Board of directors from 10 August 2024 (86th annual report, 2026). Names and roles only: the report's phone
// numbers, addresses and member numbers are private and stay off the site.
export const BOARD_SINCE = '10 August 2024'
export const DIRECTORS = [
  { name: 'Appu P.', nameMl: 'അപ്പു പി.' },
  { name: 'Thomas', nameMl: 'തോമസ്' },
  { name: 'Parameswaran P.', nameMl: 'പരമേശ്വരൻ പി.' },
  { name: 'Ratheesh M. K.', nameMl: 'രതീഷ് എം.കെ.' },
  { name: 'Sivanarayanan A. V.', nameMl: 'ശിവനാരായണൻ എ.വി.' },
  { name: 'Jayasree P. R.', nameMl: 'ജയശ്രീ പി.ആർ.' },
  { name: 'Sreemathi P.', nameMl: 'ശ്രീമതി പി.' },
  { name: 'Rajani M. K.', nameMl: 'രജനി എം.കെ.' },
  { name: 'Premjith K.', nameMl: 'പ്രേംജിത് കെ.' },
  { name: 'Abida A.', nameMl: 'ആബിദ എ.' },
  { name: 'Krishnankutty K. P. M.', nameMl: 'കൃഷ്ണൻകുട്ടി കെ.പി.എം.' },
]

// 2025–26 figures from the bank's 86th annual report (year ending 31 March 2026).
export const REPORT = {
  year: '2025–26',
  asOn: '31 March 2026',
  members: 25156,
  membersPrev: 24653,
  memberClasses: [
    { cls: 'A', count: 6718, who: 'People living in the bank’s area of work' },
    { cls: 'B', count: 1, who: 'The Government' },
    { cls: 'C', count: 16206, who: 'Gold loan members' },
    { cls: 'D', count: 2231, who: 'Monthly savings scheme (MSS) members' },
  ],
  shareCapitalLakh: 67.46,
  depositsCrore: 102.58,
  depositsPrevCrore: 90.45,
  loansCrore: 73.65,
  loansPrevCrore: 66.01,
  turnoverCrore: 682.45,
  netProfitLakh: 5.18,
  profitSince: 2012,
} as const

// Member welfare schemes, from the annual report.
export const WELFARE = [
  {
    ml: 'സഹകരണ റിസ്ക് ഫണ്ട്',
    en: 'Co-operative Risk Fund',
    text: 'If a borrower who repays on time dies during the loan period, the Kerala Co-operative Risk Fund Board clears up to ₹3 lakh of the loan. Borrowers who fall seriously ill can get up to ₹1.5 lakh. For farm and other loans (not gold or deposit loans), up to age 70.',
  },
  {
    ml: 'മെമ്പർ റിലീഫ് ഫണ്ട്',
    en: 'Member Relief Fund',
    text: 'Up to ₹50,000 for A class members under treatment for cancer, kidney transplant or dialysis, paralysis, HIV, major heart surgery, liver cirrhosis, liver transplant and other serious illnesses. Open to members of at least 3 years.',
  },
  {
    ml: 'ഡെത്ത് റിലീഫ് ഫണ്ട്',
    en: 'Death Relief Fund',
    text: 'The bank gives ₹5,000 to the family when a member dies. Members join the fund by paying ₹500.',
  },
] as const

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

// Opening hours in minutes from midnight. Sunday is treated as closed (not stated by the bank: confirm).
export type Hours = { weekday: [number, number]; saturday: [number, number] }
const h = (hh: number, mm = 0) => hh * 60 + mm

export type Branch = {
  name: string
  nameMl?: string
  address: string
  phone?: string // landline (bank's 2025 notices)
  mobile?: string // mobile (EV brochure, Dec 2026)
  hours?: Hours
  hoursText?: string
  placeholder: boolean
  /** [latitude, longitude] for the branch map. `geoExact: false` means the place, not the building. */
  geo: [number, number]
  geoExact: boolean
}

export const telHref = (n: string) => `tel:+91${n.replace(/\s/g, '').replace(/^0/, '')}`

// Branch phones and hours from the bank's notices ("Kudumbathinu Oru Karuthal" poster and 2025 deposit campaign poster).
export const BRANCHES: Branch[] = [
  { name: 'Palappuram (Head Office)', nameMl: 'പാലപ്പുറം (ഹെഡ് ഓഫീസ്)', address: 'Palappuram P.O., Palakkad, Kerala', phone: '0466 2249588', mobile: '8281049588', hours: { weekday: [h(9), h(16)], saturday: [h(9), h(13)] }, hoursText: '9:00 AM – 4:00 PM · Saturday 9:00 AM – 1:00 PM', placeholder: false, geo: [10.77089, 76.41887], geoExact: true },
  { name: 'Lakkidi', nameMl: 'ലക്കിടി', address: 'Lakkidi', phone: '0466 2230236', mobile: '9400159588', hours: { weekday: [h(8), h(15)], saturday: [h(8), h(12)] }, hoursText: '8:00 AM – 3:00 PM · Saturday 8:00 AM – 12 noon', placeholder: false, geo: [10.7747, 76.43085], geoExact: true },
  { name: 'Meetna', nameMl: 'മീറ്റ്ന', address: 'Meetna', phone: '0466 2247331', mobile: '9400359588', hours: { weekday: [h(8), h(15)], saturday: [h(8), h(12)] }, hoursText: '8:00 AM – 3:00 PM · Saturday 8:00 AM – 12 noon', placeholder: false, geo: [10.76032, 76.40537], geoExact: false },
  { name: 'Lakkidi Gate', nameMl: 'ലക്കിടി ഗെയ്റ്റ്', address: 'Lakkidi Gate', phone: '0466 2932927', mobile: '9400059588', hours: { weekday: [h(9), h(16)], saturday: [h(9), h(13)] }, hoursText: '9:00 AM – 4:00 PM · Saturday 9:00 AM – 1:00 PM', placeholder: false, geo: [10.74544, 76.45533], geoExact: false },
  { name: '19th Mile Evening Branch', nameMl: '19-ാം മൈൽ ഈവനിംഗ്', address: '19th Mile', phone: '0466 2211236', mobile: '8075073796', hours: { weekday: [h(13), h(20)], saturday: [h(13), h(17)] }, hoursText: '1:00 PM – 8:00 PM · Saturday 1:00 PM – 5:00 PM', placeholder: false, geo: [10.76896, 76.39438], geoExact: false },
]

/** Is a branch open at this moment (India time)? */
export function openState(hours: Hours, now = new Date()): { open: boolean; label: string } {
  const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }))
  const day = ist.getDay()
  const mins = ist.getHours() * 60 + ist.getMinutes()
  if (day === 0) return { open: false, label: 'Sunday: please call' }
  const [o, c] = day === 6 ? hours.saturday : hours.weekday
  const fmt = (m: number) => {
    const hh = Math.floor(m / 60), mm = m % 60, ap = hh >= 12 ? 'PM' : 'AM'
    return `${((hh + 11) % 12) + 1}${mm ? ':' + String(mm).padStart(2, '0') : ''} ${ap}`
  }
  if (mins < o) return { open: false, label: `Opens at ${fmt(o)}` }
  if (mins >= c) return { open: false, label: 'Closed now' }
  return { open: true, label: `Open now · closes ${fmt(c)}` }
}

// Deposit rates from the bank's rate board (photo from the user, Dec 2026): FD rows, savings bank 4%,
// and 0.5% more for senior citizens. Rates change: always confirm at the branch.
export const DEPOSIT_RATES = {
  source: 'As displayed at the bank. Rates may change; please confirm at the branch.',
  seniorExtra: 0.5,
  savings: 4,
  rows: [
    { ml: '15 ദിവസം മുതൽ 45 ദിവസം വരെ', en: '15 to 45 days', minDays: 15, maxDays: 45, rate: 6.25 },
    { ml: '46 ദിവസം മുതൽ 90 ദിവസം വരെ', en: '46 to 90 days', minDays: 46, maxDays: 90, rate: 6.75 },
    { ml: '91 ദിവസം മുതൽ 179 ദിവസം വരെ', en: '91 to 179 days', minDays: 91, maxDays: 179, rate: 7 },
    { ml: '180 ദിവസം മുതൽ 364 ദിവസം വരെ', en: '180 to 364 days', minDays: 180, maxDays: 364, rate: 7.75 },
    { ml: '1 വർഷം മുതൽ 2 വർഷത്തിന് താഴെ', en: '1 year to under 2 years', minDays: 365, maxDays: 729, rate: 8 },
    { ml: '2 വർഷവും അതിനു മുകളിലും', en: '2 years and above', minDays: 730, maxDays: 3650, rate: 8.1 },
  ],
} as const

export const SCHEMES = [
  {
    key: 'karuthal',
    ml: 'കുടുംബത്തിന് ഒരു കരുതൽ',
    en: 'Kudumbathinu Oru Karuthal',
    tag: 'Special deposit scheme',
    body: 'A special deposit scheme for members and customers, to help families get through natural disasters, epidemics and similar emergencies.',
    points: ['Deposit ₹25,000 to ₹3,00,000', '9% interest', 'Minimum 5 years, maximum 10 years', 'Pay in one lump sum or in 36 monthly instalments'],
    image: 'images/scheme-karuthal.webp',
  },
  {
    key: 'locker',
    ml: 'സേഫ് ഡെപ്പോസിറ്റ് ലോക്കർ',
    en: 'Safe deposit locker',
    tag: 'Available at all branches',
    body: 'Keep gold, documents and valuables safe in a bank locker. The facility is available at all branches.',
    points: [],
  },
  {
    key: 'gold',
    ml: 'സ്വർണ്ണപ്പണയ വായ്പ',
    en: 'Gold loan and other loans',
    tag: 'Low interest',
    body: 'Gold loans at a low rate of interest, and other loans for members.',
    points: [],
  },
] as const

export const OTHER_SERVICES = [
  // the bank's own station; details on the EV Charging page
  { ml: 'ഇ.വി. ചാർജിംഗ് സ്റ്റേഷൻ', en: 'EV charging station', what: '60 kW solar based fast charging, open 24x7', where: 'Jawahar College Road, Lakkidi Koottupatha', whereMl: 'ജവഹർ കോളേജ് റോഡ്, ലക്കിടി കൂട്ടുപാത', phone: '', link: '/ev-charging', icon: 'ev', image: 'images/ev-station-canopy.webp', map: 'Sree Ramakrishna Service Co-operative Bank Lakkidi Koottupatha' },
  // phone from the shop's own sign (photo, Dec 2026)
  { ml: 'നീതി മെഡിക്കൽസ്', en: 'SRK SCB Neethi Medicals', what: 'Medicines at 10% to 40% off, 8 AM to 8 PM', where: 'Bank building, Lakkidi Koottupatha', whereMl: 'ബാങ്ക് ബിൽഡിംഗ്, ലക്കിടി കൂട്ടുപാത', phone: '9188295898', icon: 'medical', image: 'images/neethi-medicals.webp', map: 'Neethi Medicals Lakkidi Koottupatha Palakkad' },
  { ml: 'രാസവളം ഡിപ്പോ', en: 'Fertiliser depot', what: 'Fertilisers for farmers, from the bank', where: 'Bank’s own building, Kavu area, Palappuram', whereMl: 'ബാങ്കിന്റെ സ്വന്തം കെട്ടിടം, കാവ് പ്രദേശം', phone: '9539585275', icon: 'leaf', image: '', map: 'Sreeramakrishna Service Cooperative Bank Palappuram Palakkad' },
] as const

export const TEAM_PHOTOS = [
  { src: 'images/team-agm-2026.webp', w: 1440, h: 960, caption: 'Directors and staff at the 86th annual general meeting, 10 October 2026', alt: 'Directors and staff of the bank seated and standing in front of the 86th annual general meeting banner' },
  { src: 'images/team-2026.webp', w: 1080, h: 720, caption: 'The SRKSCB team', alt: 'Group photo of the bank’s team outside a bank building decorated with red and white balloons' },
] as const

// Photos from the EV charging station inauguration, 12 Dec 2026 (chosen by the user; one of each moment, no repeats)
export const INAUGURATION_PHOTOS = [
  { src: 'images/inauguration/ribbon.webp', caption: 'Shri K. Premkumar MLA cuts the ribbon to open the station', ml: 'ഉദ്ഘാടനം' },
  { src: 'images/inauguration/first-charge.webp', caption: 'The first charge: the MLA plugs in an electric car', ml: 'ആദ്യ ചാർജിംഗ്' },
  { src: 'images/inauguration/charger.webp', caption: 'At the 60 kW Zeon fast charger', ml: '60 kW ചാർജർ' },
  { src: 'images/inauguration/speech.webp', caption: 'The MLA speaks at the inauguration function', ml: 'ഉദ്ഘാടന പ്രസംഗം' },
  { src: 'images/inauguration/honour.webp', caption: 'The bank honours the MLA', ml: 'ആദരം' },
  { src: 'images/inauguration/audience.webp', caption: 'Members and guests at the function', ml: 'സദസ്സ്' },
  { src: 'images/inauguration/address.webp', caption: 'The MLA addresses the gathering', ml: 'അഭിസംബോധന' },
  { src: 'images/inauguration/with-members.webp', caption: 'The MLA with members after the inauguration', ml: 'അംഗങ്ങൾക്കൊപ്പം' },
  { src: 'images/inauguration/group.webp', caption: 'Directors, staff and guests at the new station', ml: 'ഒത്തുചേരൽ' },
  { src: 'images/inauguration/memento-1.webp', caption: 'The MLA presents a memento', ml: 'ഉപഹാര സമർപ്പണം' },
  { src: 'images/inauguration/speaker-1.webp', caption: 'Felicitation speech', ml: 'ആശംസ' },
  { src: 'images/inauguration/honour-guest.webp', caption: 'Honouring a guest', ml: 'ആദരം' },
  { src: 'images/inauguration/memento-2.webp', caption: 'The MLA presents a memento', ml: 'ഉപഹാര സമർപ്പണം' },
  { src: 'images/inauguration/speaker-2.webp', caption: 'Felicitation speech', ml: 'ആശംസ' },
  { src: 'images/inauguration/speaker-3.webp', caption: 'On stage at the function', ml: 'വേദിയിൽ' },
  { src: 'images/inauguration/memento-3.webp', caption: 'The MLA presents a memento', ml: 'ഉപഹാര സമർപ്പണം' },
  { src: 'images/inauguration/speaker-4.webp', caption: 'Felicitation speech', ml: 'ആശംസ' },
  { src: 'images/inauguration/speaker-5.webp', caption: 'Felicitation speech', ml: 'ആശംസ' },
  { src: 'images/inauguration/memento-4.webp', caption: 'The MLA presents a memento', ml: 'ഉപഹാര സമർപ്പണം' },
  { src: 'images/inauguration/stage.webp', caption: 'On stage at the function', ml: 'വേദിയിൽ' },
  { src: 'images/inauguration/speaker-6.webp', caption: 'Felicitation speech', ml: 'ആശംസ' },
  { src: 'images/inauguration/memento-5.webp', caption: 'The MLA presents a memento', ml: 'ഉപഹാര സമർപ്പണം' },
  { src: 'images/inauguration/speaker-7.webp', caption: 'Felicitation speech', ml: 'ആശംസ' },
  { src: 'images/inauguration/speaker-8.webp', caption: 'Felicitation speech', ml: 'ആശംസ' },
  { src: 'images/inauguration/speaker-9.webp', caption: 'Felicitation speech', ml: 'ആശംസ' },
  { src: 'images/inauguration/speaker-10.webp', caption: 'Felicitation speech', ml: 'ആശംസ' },
  { src: 'images/inauguration/station.webp', caption: 'The station on opening day', ml: 'ചാർജിംഗ് സ്റ്റേഷൻ' },
] as const

export type NewsItem = {
  kind: 'News' | 'Event'
  title: string
  titleMl?: string
  date: string
  iso?: string
  body: string
  image?: string
  /** Posters are shown whole (contain) instead of cropped */
  poster?: boolean
  /** Where the whole card leads, with its button text */
  link?: { to: string; label: string }
  placeholder: boolean
}

export const NEWS: NewsItem[] = [
  {
    kind: 'Event',
    title: 'Inauguration of the EV charging station',
    titleMl: 'ഇ.വി. ചാർജിംഗ് സ്റ്റേഷൻ ഉദ്ഘാടനം',
    date: 'Saturday, 12 December 2026, 9:00 AM',
    iso: '2026-12-12',
    body: 'Shri K. Premkumar, MLA for Ottapalam, inaugurates the bank’s 60 kW super-fast EV charging station at Jawahar College Road, Lakkidi Koottupatha: the first in the cooperative sector in Palakkad district.',
    image: 'images/inauguration/ribbon.webp',
    link: { to: '/ev-charging#inauguration', label: `See all ${INAUGURATION_PHOTOS.length} photos` },
    placeholder: false,
  },
  {
    kind: 'Event',
    title: '86th annual general meeting',
    titleMl: '86-ാമത് വാർഷിക പൊതുയോഗം',
    date: 'Saturday, 10 October 2026, 11:00 AM',
    iso: '2026-10-10',
    body: 'The bank’s 86th annual general meeting was held at the Palappuram Desa Committee hall, Chinakkathoor Kavu ground. The 2025–26 report: deposits crossed the ₹100 crore target to reach ₹102.58 crore, loans grew to ₹73.65 crore, members to 25,156, and the bank stayed in profit.',
    image: 'images/team-agm-2026.webp',
    placeholder: false,
  },
  {
    kind: 'News',
    title: '45th deposit mobilisation campaign',
    titleMl: '45-ാമത് നിക്ഷേപ സമാഹരണ യജ്ഞം',
    date: '5 March – 3 April 2025',
    iso: '2025-03-05',
    body: 'Up to 9.25% interest on fixed deposits for senior citizens (2 years and above). Service hours across the bank’s branches extended: 8 AM to 8 PM.',
    image: 'images/news-deposit-campaign-2025.webp',
    poster: true,
    placeholder: false,
  },
  {
    kind: 'Event',
    title: 'Cooperative Onam market: Nendran bananas',
    titleMl: 'സഹകരണ ഓണ വിപണി: നേന്ത്രപ്പഴം',
    date: '12 September 2024, from 8:00 AM',
    iso: '2024-09-12',
    body: 'Nendran bananas at the cooperative Onam market in the old bank building.',
    image: 'images/news-onam-vipani-2024.webp',
    poster: true,
    placeholder: false,
  },
  {
    kind: 'Event',
    title: 'Onam Chantha',
    titleMl: 'ഓണച്ചന്ത',
    date: '9 September 2024, from 10:00 AM',
    iso: '2024-09-09',
    body: 'Essential goods below market price at the old bank building, Palappuram; a kit for ₹1,450. Inaugurated by Shri K. Rajesh, Vice Chairman of the municipality.',
    image: 'images/news-onam-chantha-2024.webp',
    poster: true,
    placeholder: false,
  },
]

