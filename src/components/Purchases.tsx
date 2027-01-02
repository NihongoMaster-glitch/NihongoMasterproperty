import type { ReactNode } from 'react'
import type { Purchase } from '../api.ts'
import { formatDay, money } from '../format.ts'

export const PAY_STATUS = { paid: ['nx-badge--correct', 'Paid'], waiting: ['nx-badge--review', 'Waiting for payment'], refunded: ['', 'Refunded'] } as const

export function PurchaseTable({ rows, action }: { rows: Purchase[]; action?: (p: Purchase) => ReactNode }) {
  return (
    <div className="nx-tablewrap"><table className="nx-table">
      <thead><tr><th>Date</th><th>What was bought</th><th>Amount</th><th>Paid with</th><th>Receipt</th><th>Status</th></tr></thead>
      <tbody>{rows.map((p) => (
        <tr key={p.id}><td style={{ whiteSpace: 'nowrap' }}>{formatDay(p.paidOn)}</td><td>{p.item}</td><td style={{ whiteSpace: 'nowrap' }}><b>{money(p.amount, p.currency)}</b></td>
          <td>{p.method}{p.account && <><br /><span className="nx-muted">{p.account}</span></>}</td><td>{p.reference || <span className="nx-muted">None</span>}</td>
          <td>{action ? action(p) : <span className={`nx-badge ${PAY_STATUS[p.status][0]}`}>{PAY_STATUS[p.status][1]}</span>}</td></tr>))}</tbody>
    </table></div>
  )
}
