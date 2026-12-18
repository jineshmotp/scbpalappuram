import { DEPOSIT_RATES } from '../data/site'
import { Ml } from './bits'

/** Fixed deposit rates as published by the bank, with the senior-citizen rate alongside. */
export default function RateTable() {
  const best = DEPOSIT_RATES.rows[DEPOSIT_RATES.rows.length - 1].rate
  return (
    <div className="rates">
      <div className="rates__lead">
        <p className="rates__big">
          <span className="rates__num">{(best + DEPOSIT_RATES.seniorExtra).toFixed(2)}%</span>
          <span>
            up to, for senior citizens
            <Ml className="rates__ml">മുതിർന്ന പൗരന്മാർക്ക്</Ml>
          </span>
        </p>
        <p className="rates__note">
          Senior citizens get {DEPOSIT_RATES.seniorExtra}% more on fixed deposits. <Ml>മുതിർന്ന പൗരന്മാർക്ക് 0.5% പലിശ കൂടുതൽ.</Ml>
        </p>
      </div>
      <div className="rates__table-wrap">
        <table className="rates__table">
          <caption className="sr-only">Fixed deposit interest rates</caption>
          <thead>
            <tr>
              <th scope="col">
                Period <Ml>കാലാവധി</Ml>
              </th>
              <th scope="col">General</th>
              <th scope="col">Senior citizens</th>
            </tr>
          </thead>
          <tbody>
            {DEPOSIT_RATES.rows.map((r) => (
              <tr key={r.en}>
                <th scope="row">
                  {r.en}
                  <Ml className="rates__row-ml">{r.ml}</Ml>
                </th>
                <td>{r.rate.toFixed(2)}%</td>
                <td className="rates__senior">{(r.rate + DEPOSIT_RATES.seniorExtra).toFixed(2)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="rates__savings">
          Savings bank account <Ml>സേവിംഗ്സ് ബാങ്ക് അക്കൗണ്ട്</Ml>
          <strong>{DEPOSIT_RATES.savings.toFixed(2)}%</strong>
        </p>
        <p className="rates__source">{DEPOSIT_RATES.source}</p>
      </div>
    </div>
  )
}
