import { useState } from 'react'
import type { PayDetail, Price } from '../api.ts'
import { money } from '../format.ts'
import { useUser } from '../session.tsx'
import { useLoad } from '../useLoad.ts'
import { Loading } from './ui.tsx'

/** Ways students pay the school. Account details stay off public pages. */
export const PAY_WITH = 'GCash or bank transfer'
const WAIT = 'Staff confirm the payment and open your book. This can take 3 to 5 minutes.'
const amount = (price: Price | null) => (price ? money(price.amount, price.currency) : 'the price staff tell you')

const Steps = ({ steps }: { steps: string[] }) => <ol className="pay-steps">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
const Safe = ({ children }: { children: string }) => <p className="nx-small nx-muted">{children} Never share your GCash PIN, one-time code or bank password with anyone.</p>

/** For visitors: the steps, without account details. */
export function HowToPay({ price }: { price: Price | null }) {
  return (
    <>
      <Steps steps={['Create your account and choose this book.', 'After you sign up, the site shows you the GCash or bank details.', `Pay ${amount(price)} by ${PAY_WITH}.`, `Upload your receipt on this site. ${WAIT}`]} />
      <Safe>Pay only to the details you see here after you sign in.</Safe>
    </>
  )
}

/** For signed-in students: the school's accounts and the steps. */
export function PayHere({ price }: { price: Price | null }) {
  const user = useUser()
  const { data, error, reload } = useLoad<PayDetail[]>('/pay-details')
  if (!data) return <Loading error={error} retry={reload} />
  if (!data.length) return (
    <>
      <Steps steps={['Ask Nexora Academy staff for the GCash or bank details.', `Pay ${amount(price)} by ${PAY_WITH}.`, `Upload your receipt below. ${WAIT}`]} />
      <Safe>Pay only to the details that Nexora Academy staff give you.</Safe>
    </>
  )
  return (
    <>
      <Steps steps={[`Pay ${amount(price)} to ${data.length > 1 ? 'one of these accounts' : 'this account'}. Check the account name before you send.`, `Write your student number, ${user.studentNo}, in the payment message if you can.`, `Upload your receipt below. ${WAIT}`]} />
      <ul className="pay-to" aria-label="Where to pay">{data.map((d) => <Account key={d.method} d={d} />)}</ul>
      <Safe>Pay only to the details on this page.</Safe>
    </>
  )
}

function Account({ d }: { d: PayDetail }) {
  const [note, setNote] = useState('')
  const copy = async () => {
    try { await navigator.clipboard.writeText(d.number.replace(/[\s-]/g, '')); setNote('Copied') } catch { setNote('Please type the number') }
  }
  return (
    <li><div><span>{d.method}{d.bank && `, ${d.bank}`}</span><b>{d.number}</b><span>{d.name}</span></div>
      <div className="nx-row"><button type="button" className="nx-btn nx-btn--outline" aria-label={`Copy the ${d.method} number`} onClick={() => void copy()}>Copy number</button><span role="status" className="nx-small">{note}</span></div></li>
  )
}
