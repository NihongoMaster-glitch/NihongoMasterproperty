import type { Price } from '../api.ts'
import { money } from '../format.ts'

/** Ways students pay the school. Account details stay off public pages: staff give them to each student. */
export const PAY_WITH = 'GCash or bank transfer'

export function HowToPay({ price, joined = false }: { price: Price | null; joined?: boolean }) {
  const steps = [
    ...(joined ? [] : ['Create your account and choose this book.']),
    'Ask Nexora Academy staff for the GCash or bank details.',
    `Pay ${price ? money(price.amount, price.currency) : 'the price staff tell you'} by ${PAY_WITH}.`,
    `Upload your receipt ${joined ? 'below' : 'on this site'}. Staff confirm the payment and open your book. This can take 3 to 5 minutes.`,
  ]
  return (
    <>
      <ol className="pay-steps">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <p className="nx-small nx-muted">Pay only to the details that Nexora Academy staff give you. Never share your GCash PIN, one-time code or bank password with anyone.</p>
    </>
  )
}
