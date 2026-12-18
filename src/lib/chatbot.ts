/**
 * Help-desk chatbot "brain": answers only from the bank's published details in data/site.ts.
 * No server, no AI service and nothing typed leaves the browser (except when the user taps WhatsApp).
 * Understands English, Malayalam and Manglish keywords.
 */
import { BANK, BRANCHES, DEPOSIT_RATES, EV, MANAGEMENT, NEWS, OTHER_SERVICES, SCHEMES, openState, telHref, type Branch } from '../data/site'

export type ChatLink = { label: string; to?: string; href?: string }
export type Reply = { lines: string[]; ml?: string; links?: ChatLink[]; note?: string }

export const QUICK = [
  { label: 'Interest rates', ml: 'പലിശ നിരക്ക്', ask: 'interest rates' },
  { label: 'Branch timings', ml: 'സമയം', ask: 'branch timings' },
  { label: 'Gold loan', ml: 'സ്വർണ്ണപ്പണയം', ask: 'gold loan' },
  { label: 'EV charging', ml: 'ഇ.വി. ചാർജിംഗ്', ask: 'ev charging' },
  { label: 'Karuthal scheme', ml: 'കരുതൽ', ask: 'karuthal scheme' },
  { label: 'Contact', ml: 'ബന്ധപ്പെടുക', ask: 'contact number' },
] as const

const wa = (text: string) => `${BANK.whatsappHref}?text=${encodeURIComponent(text)}`
const CALL: ChatLink = { label: `Call ${BANK.phone}`, href: BANK.phoneHref }
const WA: ChatLink = { label: 'WhatsApp the bank', href: wa('Hello, I have a question:') }
const pct = (n: number) => `${n.toFixed(2)}%`

type Intent = { key: string; words: string[]; answer: (q: string) => Reply }

const branchLine = (b: Branch) => {
  const st = b.hours ? openState(b.hours) : null
  return `${b.name}: ${b.hoursText ?? 'please call for hours'}${st ? ` (${st.label})` : ''}`
}

/** Branch names a person might type, most specific first ("lakkidi gate" before "lakkidi"). */
const BRANCH_WORDS: [string[], string][] = [
  [['lakkidi gate', 'ലക്കിടി ഗെയ്റ്റ്', 'gate'], 'Lakkidi Gate'],
  [['19th mile', '19 mile', 'evening', 'ഈവനിംഗ്', 'മൈൽ'], '19th Mile Evening Branch'],
  [['meetna', 'മീറ്റ്ന'], 'Meetna'],
  [['lakkidi', 'ലക്കിടി'], 'Lakkidi'],
  [['head office', 'palappuram', 'പാലപ്പുറം', 'main office', 'ഹെഡ് ഓഫീസ്'], 'Palappuram (Head Office)'],
]

function findBranch(q: string): Branch | undefined {
  for (const [words, name] of BRANCH_WORDS) {
    if (words.some((w) => q.includes(w))) return BRANCHES.find((b) => b.name === name)
  }
}

function branchReply(b: Branch): Reply {
  const st = b.hours ? openState(b.hours) : null
  const lines = [`${b.name}${b.nameMl ? ` (${b.nameMl})` : ''}`]
  if (b.hoursText) lines.push(`Hours: ${b.hoursText}`)
  if (st) lines.push(`Right now: ${st.label}`)
  if (b.phone) lines.push(`Phone: ${b.phone}${b.mobile ? ` · ${b.mobile}` : ''}`)
  const links: ChatLink[] = []
  if (b.phone) links.push({ label: `Call ${b.phone}`, href: telHref(b.phone) })
  links.push({
    label: 'Open in Google Maps',
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BANK.nameEn} ${b.address}`)}`,
  })
  links.push({ label: 'All branches', to: '/branches' })
  return { lines, links, note: 'Sunday and holiday hours: please call to confirm.' }
}

/** "1 year", "6 months", "90 days", "2 varsham" → days, to pick the matching FD row. */
function periodDays(q: string): number | undefined {
  const m = q.match(/(\d+(?:\.\d+)?)\s*(day|days|divasam|ദിവസ|month|months|masam|മാസ|year|years|yr|yrs|varsham|varsh|വർഷ)/)
  if (!m) return
  const n = parseFloat(m[1])
  const u = m[2]
  if (/day|divas|ദിവസ/.test(u)) return Math.round(n)
  if (/month|masam|മാസ/.test(u)) return Math.round(n * 30.42)
  return Math.round(n * 365)
}

const INTENTS: Intent[] = [
  {
    key: 'karuthal',
    words: ['karuthal', 'കരുതൽ', 'kudumbathinu', 'കുടുംബ', 'family scheme', 'special scheme', 'scheme', 'പദ്ധതി', 'padhathi'],
    answer: () => {
      const s = SCHEMES[0]
      return {
        ml: s.ml,
        lines: [`${s.en}: ${s.body}`, ...s.points],
        links: [{ label: 'See the scheme', to: '/services#schemes' }, { label: 'Ask on WhatsApp', href: wa(`I am interested in the ${s.en} scheme.`) }],
      }
    },
  },
  {
    key: 'rates',
    words: ['rate', 'interest', 'fd', 'fixed', 'deposit', 'palisa', 'pallisa', 'പലിശ', 'നിക്ഷേപ', 'nikshepam', 'senior', 'mature', 'maturity', '%'],
    answer: (q) => {
      const days = periodDays(q)
      const senior = /senior|60|മുതിർന്ന|muthirnna|old age|pension/.test(q)
      const extra = DEPOSIT_RATES.seniorExtra
      if (days) {
        const row = DEPOSIT_RATES.rows.find((r) => days >= r.minDays && days <= r.maxDays)
        if (row) {
          return {
            ml: `${row.ml}: ${pct(row.rate + (senior ? extra : 0))}`,
            lines: [
              `Fixed deposit for ${row.en}: ${pct(row.rate)} a year.`,
              `Senior citizens: ${pct(row.rate + extra)}.`,
            ],
            links: [{ label: 'Work out my maturity amount', to: '/services#calculator' }, { label: 'All rates', to: '/services#rates' }],
            note: DEPOSIT_RATES.source,
          }
        }
      }
      return {
        ml: 'സ്ഥിര നിക്ഷേപ പലിശ നിരക്കുകൾ',
        lines: [
          ...DEPOSIT_RATES.rows.map((r) => `${r.en}: ${pct(r.rate)} (senior ${pct(r.rate + extra)})`),
          `Senior citizens get ${extra}% more.`,
          `Savings bank account: ${pct(DEPOSIT_RATES.savings)} a year.`,
        ],
        links: [{ label: 'FD calculator', to: '/services#calculator' }, { label: 'Rate table', to: '/services#rates' }],
        note: DEPOSIT_RATES.source,
      }
    },
  },
  {
    key: 'gold',
    words: ['gold', 'swarnam', 'swarna', 'സ്വർണ്ണ', 'സ്വർണ', 'pannayam', 'panayam', 'പണയ', 'ornament', 'jewel'],
    answer: () => ({
      ml: SCHEMES[2].ml,
      lines: [SCHEMES[2].body, 'For today’s gold loan rate and the amount per gram, please call or visit any branch.'],
      links: [CALL, { label: 'Ask on WhatsApp', href: wa('I would like to know about gold loans.') }, { label: 'Loans', to: '/services#loans' }],
    }),
  },
  {
    key: 'loan',
    words: ['loan', 'vaypa', 'vaaypa', 'വായ്പ', 'emi', 'borrow', 'credit', 'housing', 'vehicle loan', 'personal loan'],
    answer: () => ({
      ml: 'വായ്പ സേവനങ്ങൾ',
      lines: [
        'The bank gives gold loans and other loans for members: for individuals, business and community needs.',
        'Use the EMI calculator to see a monthly instalment, then talk to the bank for the exact rate and documents.',
      ],
      links: [{ label: 'EMI calculator', to: '/services#calculator' }, CALL, { label: 'Ask on WhatsApp', href: wa('I would like to know about loans.') }],
    }),
  },
  {
    key: 'locker',
    words: ['locker', 'ലോക്കർ', 'safe deposit', 'valuables'],
    answer: () => ({
      ml: SCHEMES[1].ml,
      lines: [SCHEMES[1].body, 'For locker sizes, rent and availability, please call your branch.'],
      links: [{ label: 'Branches', to: '/branches' }, CALL],
    }),
  },
  {
    key: 'ev',
    words: ['ev', 'charging', 'charge', 'charger', 'electric', 'ചാർജ', 'vehicle', 'car', 'scooter', 'zeon', 'kw'],
    answer: () => ({
      ml: EV.firstMl,
      lines: [
        `${EV.first}.`,
        `${BANK.evPowerKw} kW super fast charging, solar based, open 24 hours every day.`,
        `Where: ${EV.address}, ${EV.site.charAt(0).toLowerCase()}${EV.site.slice(1)}.`,
        `Charge with the ${EV.app} app or a Zeon RFID key. Zeon help: ${EV.helpPhone}.`,
      ],
      links: [
        { label: 'EV charging details', to: '/ev-charging' },
        { label: 'Directions', href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${EV.address} ${BANK.district}`)}` },
      ],
    }),
  },
  {
    key: 'hours',
    words: ['time', 'timing', 'timings', 'hour', 'hours', 'open', 'close', 'closed', 'samayam', 'സമയം', 'sunday', 'saturday', 'holiday', 'today', 'innu', 'ഇന്ന്', 'working'],
    answer: () => ({
      ml: 'ശാഖകളുടെ പ്രവർത്തന സമയം',
      lines: BRANCHES.map(branchLine),
      links: [{ label: 'All branch details', to: '/branches' }, CALL],
      note: 'Sunday and holiday hours: please call to confirm.',
    }),
  },
  {
    key: 'branches',
    words: ['branch', 'branches', 'ശാഖ', 'shakha', 'location', 'where', 'evide', 'എവിടെ', 'address', 'vilasam', 'വിലാസം', 'map', 'near', 'atm'],
    answer: () => ({
      ml: 'ഞങ്ങളുടെ ശാഖകൾ',
      lines: [`${BANK.branches} branches:`, ...BRANCHES.map((b) => `${b.name}${b.phone ? `: ${b.phone}` : ''}`)],
      links: [{ label: 'All branch details', to: '/branches' }],
    }),
  },
  {
    key: 'internet',
    words: ['internet', 'online', 'net banking', 'netbanking', 'mobile banking', 'app', 'upi', 'login', 'password'],
    answer: () => ({
      lines: ['For internet or mobile banking access, please contact the head office. They will help you register.'],
      links: [CALL, WA],
      note: 'Never share your PIN, password or OTP with anyone, including in this chat.',
    }),
  },
  {
    key: 'account',
    words: ['account', 'savings', 'sb', 'member', 'membership', 'അംഗത്വ', 'angathvam', 'join', 'open', 'kyc', 'document', 'aadhaar', 'pan', 'share'],
    answer: () => ({
      ml: 'അക്കൗണ്ട് / അംഗത്വം',
      lines: [
        'You can open a savings account or become a member of the cooperative at any branch.',
        'Please call or WhatsApp first to check which documents to bring.',
      ],
      links: [{ label: 'Services', to: '/services' }, CALL, { label: 'Ask on WhatsApp', href: wa('I would like to open an account. Which documents should I bring?') }],
    }),
  },
  {
    key: 'medical',
    words: ['medical', 'medicine', 'neethi', 'നീതി', 'pharmacy', 'marunnu', 'മരുന്ന്'],
    answer: () => {
      const m = OTHER_SERVICES.find((o) => o.icon === 'medical')!
      return { ml: m.ml, lines: [`${m.en}: ${m.where}.`, `Phone: ${m.phone}`], links: [{ label: 'Other services', to: '/services#more' }] }
    },
  },
  {
    key: 'fertiliser',
    words: ['fertiliser', 'fertilizer', 'valam', 'വളം', 'depot', 'farming', 'krishi', 'കൃഷി'],
    answer: () => {
      const f = OTHER_SERVICES.find((o) => o.icon === 'leaf')!
      return { ml: f.ml, lines: [`${f.en}: ${f.where}.`, `Phone: ${f.phone}`], links: [{ label: `Call ${f.phone}`, href: telHref(f.phone) }] }
    },
  },
  {
    key: 'about',
    words: ['about', 'history', 'established', 'president', 'secretary', 'board', 'director', 'charithram', 'ചരിത്രം', 'who', 'grade', 'licence', 'staff'],
    answer: () => ({
      ml: BANK.nameMl,
      lines: [
        `${BANK.nameEn}, ${BANK.postOffice}, ${BANK.district}. Established in ${BANK.established}.`,
        `${BANK.grade}, Ltd. No. ${BANK.licence}, ${BANK.branches} branches.`,
        ...MANAGEMENT.map((m) => `${m.role}: ${m.name}`),
      ],
      links: [{ label: 'About the bank', to: '/about' }],
    }),
  },
  {
    key: 'news',
    words: ['news', 'event', 'events', 'onam', 'agm', 'meeting', 'campaign', 'varthakal', 'വാർത്ത'],
    answer: () => ({
      ml: 'വാർത്തകൾ',
      lines: NEWS.slice(0, 3).map((n) => `${n.date}: ${n.title}`),
      links: [{ label: 'All news', to: '/news' }],
    }),
  },
  {
    key: 'contact',
    words: ['contact', 'phone', 'call', 'number', 'whatsapp', 'email', 'mail', 'vilikk', 'വിളിക്ക', 'ഫോൺ', 'manager', 'complaint', 'help'],
    answer: () => ({
      ml: 'ബന്ധപ്പെടുക',
      lines: [`Phone: ${BANK.phone}`, `WhatsApp: ${BANK.whatsapp}`, `Email: ${BANK.email}`],
      links: [CALL, WA, { label: 'Email', href: `mailto:${BANK.email}` }, { label: 'Contact page', to: '/contact' }],
    }),
  },
]

const GREET = /^(hi+|hello|hey|hai|namaskaram|namaste|നമസ്കാരം|good (morning|afternoon|evening))\b/
const THANKS = /(thank|thanks|nanni|നന്ദി|ok+|okay|super|great)\b/

export function welcome(): Reply {
  return {
    ml: 'നമസ്കാരം! എന്താണ് അറിയേണ്ടത്?',
    lines: [`Hello! I can help with interest rates, branch timings, loans, the EV charging station and more at ${BANK.short}.`, 'Tap a topic below or type your question.'],
  }
}

export function answer(input: string): Reply {
  const q = ` ${input.toLowerCase().replace(/\s+/g, ' ').trim()} `
  const plain = q.trim()
  if (/\b(otp|pin|cvv|password)\b/.test(q) && /\d{4,}/.test(q)) {
    return { lines: ['Please don’t type PINs, passwords or OTPs here. The bank will never ask for them.'], links: [CALL] }
  }
  if (GREET.test(plain) && plain.split(' ').length <= 3) return welcome()
  if (THANKS.test(plain) && plain.split(' ').length <= 3) return { ml: 'നന്ദി!', lines: ['You’re welcome. Anything else?'] }

  // a named branch wins, unless the question is clearly about something else (e.g. "EV charging at Lakkidi")
  const branch = findBranch(q)
  const scored = INTENTS.map((it) => ({ it, score: it.words.reduce((n, w) => n + (q.includes(w.length <= 3 ? ` ${w} ` : w) ? 1 : 0), 0) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
  const top = scored[0]?.it.key
  if (branch && (!top || top === 'hours' || top === 'branches' || top === 'contact')) return branchReply(branch)
  if (top) return INTENTS.find((i) => i.key === top)!.answer(q)

  return {
    ml: 'ക്ഷമിക്കണം, ഇതിന് എനിക്ക് ഉത്തരം അറിയില്ല.',
    lines: ['Sorry, I don’t have that answer yet. The bank staff can help: call, or send your question on WhatsApp.'],
    links: [CALL, { label: 'Send this on WhatsApp', href: wa(input) }],
  }
}
