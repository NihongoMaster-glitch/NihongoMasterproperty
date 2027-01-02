export interface Mail { to: string[]; subject: string; text: string }
/** The same words as the plain text, for mail programs that prefer HTML. */
const html = (text: string) => `<p>${text.trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>')}</p>`

export type SendMail = (mail: Mail) => Promise<void>

/** Sends through Brevo. Returns null until both settings are filled in, and the site works without it. */
export function brevoMailer(apiKey?: string, from?: string, request: typeof fetch = fetch): SendMail | null {
  if (!apiKey?.trim() || !from?.trim()) return null
  return async ({ to, subject, text }) => {
    const res = await request('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': apiKey.trim(), 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ sender: { name: 'Nexora Academy', email: from.trim() }, to: to.map((email) => ({ email })), subject, textContent: text, htmlContent: html(text) }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) {
      const { code } = (await res.json().catch(() => ({}))) as { code?: unknown }
      throw new Error(`Brevo answered ${res.status}${typeof code === 'string' ? ` ${code.slice(0, 60)}` : ''}`)
    }
  }
}
