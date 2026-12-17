import { useId, useMemo, useState } from 'react'
import { BANK, DEPOSIT_RATES } from '../data/site'
import { Ml } from './bits'
import Icon from './Icon'
import Counter from './reactbits/Counter'

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN')

function rateFor(days: number, senior: boolean) {
  const row = DEPOSIT_RATES.rows.find((r) => days >= r.minDays && days <= r.maxDays) ?? DEPOSIT_RATES.rows[DEPOSIT_RATES.rows.length - 1]
  return row.rate + (senior ? DEPOSIT_RATES.seniorExtra : 0)
}

/** FD maturity: simple interest under 6 months, quarterly compounding from 6 months (common Indian practice). */
function fdMaturity(p: number, ratePct: number, days: number) {
  const r = ratePct / 100
  if (days < 180) return p * (1 + (r * days) / 365)
  return p * Math.pow(1 + r / 4, (4 * days) / 365)
}

function emi(p: number, ratePct: number, months: number) {
  const r = ratePct / 1200
  if (r === 0) return p / months
  return (p * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
}

function Field({ label, ml, value, min, max, step, onChange, format }: { label: string; ml?: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; format: (v: number) => string }) {
  const id = useId()
  return (
    <div className="calc__field">
      <div className="calc__field-head">
        <label htmlFor={id}>
          {label} {ml && <Ml className="calc__ml">{ml}</Ml>}
        </label>
        <input
          className="calc__num"
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-label={`${label} value`}
          onChange={(e) => onChange(Math.min(max, Math.max(min, Number(e.target.value) || min)))}
        />
      </div>
      <input id={id} className="calc__range" type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ '--fill': `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} />
      <div className="calc__scale">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  )
}

function Result({ label, value, strong }: { label: string; value: number; strong?: boolean }) {
  return (
    <div className={`calc__out${strong ? ' calc__out--strong' : ''}`}>
      <span className="calc__out-label">{label}</span>
      <span className="calc__out-value" aria-live="polite">
        <Counter value={Math.round(value)} prefix="₹" locale="en-IN" duration={0.6} stagger={0.03} fontSize="inherit" fontWeight="inherit" textColor="currentColor" gap={0} padding={0} tabular />
        <span className="sr-only">{inr(value)}</span>
      </span>
    </div>
  )
}

function FdCalc() {
  const [amount, setAmount] = useState(100000)
  const [months, setMonths] = useState(24)
  const [senior, setSenior] = useState(false)
  const days = Math.round(months * 30.42)
  const rate = rateFor(days, senior)
  const maturity = useMemo(() => fdMaturity(amount, rate, days), [amount, rate, days])
  const msg = encodeURIComponent(`Hello, I would like to open a fixed deposit of ${inr(amount)} for ${months} months${senior ? ' (senior citizen)' : ''}. Please share the details.`)
  return (
    <div className="calc__body">
      <div className="calc__inputs">
        <Field label="Deposit amount" ml="നിക്ഷേപ തുക" value={amount} min={10000} max={2500000} step={5000} onChange={setAmount} format={inr} />
        <Field label="Period (months)" ml="കാലാവധി" value={months} min={1} max={120} step={1} onChange={setMonths} format={(v) => `${v} mo`} />
        <label className="calc__check">
          <input type="checkbox" checked={senior} onChange={(e) => setSenior(e.target.checked)} />
          <span>
            Senior citizen <Ml>മുതിർന്ന പൗരൻ</Ml> (+{DEPOSIT_RATES.seniorExtra}%)
          </span>
        </label>
      </div>
      <div className="calc__result">
        <p className="calc__rate">
          <Icon name="percent" size={20} /> Interest rate <strong>{rate.toFixed(2)}%</strong>
        </p>
        <Result label="Interest earned" value={maturity - amount} />
        <Result label="Amount at maturity" value={maturity} strong />
        <a className="btn btn--solid calc__cta" href={`${BANK.whatsappHref}?text=${msg}`} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={18} /> Enquire on WhatsApp
        </a>
        <p className="calc__fine">An estimate from the published rates. The bank will confirm the exact amount.</p>
      </div>
    </div>
  )
}

function EmiCalc() {
  const [amount, setAmount] = useState(200000)
  const [rate, setRate] = useState(10)
  const [months, setMonths] = useState(36)
  const e = useMemo(() => emi(amount, rate, months), [amount, rate, months])
  const msg = encodeURIComponent(`Hello, I would like to know about a loan of ${inr(amount)} for ${months} months. Please share the interest rate and details.`)
  return (
    <div className="calc__body">
      <div className="calc__inputs">
        <Field label="Loan amount" ml="വായ്പ തുക" value={amount} min={10000} max={2500000} step={5000} onChange={setAmount} format={inr} />
        <Field label="Interest rate (% a year)" ml="പലിശ നിരക്ക്" value={rate} min={5} max={18} step={0.25} onChange={setRate} format={(v) => `${v}%`} />
        <Field label="Period (months)" ml="കാലാവധി" value={months} min={6} max={120} step={1} onChange={setMonths} format={(v) => `${v} mo`} />
      </div>
      <div className="calc__result">
        <Result label="Monthly instalment (EMI)" value={e} strong />
        <Result label="Total interest" value={e * months - amount} />
        <Result label="Total payable" value={e * months} />
        <a className="btn btn--solid calc__cta" href={`${BANK.whatsappHref}?text=${msg}`} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={18} /> Ask for the loan rate
        </a>
        <p className="calc__fine">Loan rates depend on the loan type. Enter the rate the bank gives you; this is an estimate.</p>
      </div>
    </div>
  )
}

/** FD maturity and loan EMI calculators (tabs). */
export default function Calculators() {
  const [tab, setTab] = useState<'fd' | 'emi'>('fd')
  return (
    <div className="calc">
      <div className="calc__tabs" role="tablist" aria-label="Calculators">
        <button type="button" role="tab" id="tab-fd" aria-controls="panel-fd" aria-selected={tab === 'fd'} className="calc__tab" onClick={() => setTab('fd')}>
          <Icon name="deposits" size={20} /> Fixed deposit <Ml>സ്ഥിര നിക്ഷേപം</Ml>
        </button>
        <button type="button" role="tab" id="tab-emi" aria-controls="panel-emi" aria-selected={tab === 'emi'} className="calc__tab" onClick={() => setTab('emi')}>
          <Icon name="calculator" size={20} /> Loan EMI <Ml>വായ്പ</Ml>
        </button>
      </div>
      <div role="tabpanel" id={tab === 'fd' ? 'panel-fd' : 'panel-emi'} aria-labelledby={tab === 'fd' ? 'tab-fd' : 'tab-emi'}>
        {tab === 'fd' ? <FdCalc /> : <EmiCalc />}
      </div>
    </div>
  )
}
