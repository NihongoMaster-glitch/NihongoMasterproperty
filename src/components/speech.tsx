import { useEffect, useRef, useState } from 'react'
import { Jp, plain } from './ui.tsx'

const canSpeak = 'speechSynthesis' in window

export function Listen({ text }: { text: string }) {
  const [on, setOn] = useState(false)
  if (!canSpeak) return null
  const speak = () => {
    speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(plain(text))
    u.lang = 'ja-JP'
    u.rate = 0.85
    u.onend = u.onerror = () => setOn(false)
    setOn(true)
    speechSynthesis.speak(u)
  }
  return <button type="button" className="listen" data-on={on} onClick={speak} aria-label={`Listen: ${plain(text)}`}><span aria-hidden="true" lang="ja">聞</span></button>
}

/** Reads the lines one after another. The voice changes a little with each line, because the speaker changes. */
export function Heard({ lines, open }: { lines: string[]; open: boolean }) {
  const [on, setOn] = useState(false)
  useEffect(() => () => { if (canSpeak) speechSynthesis.cancel() }, [])
  const words = <ul className="heard-words">{lines.map((l, i) => <li key={i} className="nx-jp"><Jp text={l} /></li>)}</ul>
  const play = () => {
    speechSynthesis.cancel()
    setOn(true)
    lines.forEach((l, i) => {
      const u = new SpeechSynthesisUtterance(plain(l))
      u.lang = 'ja-JP'
      u.rate = 0.85
      u.pitch = i % 2 ? 0.8 : 1.15
      if (i === lines.length - 1) u.onend = () => setOn(false)
      u.onerror = () => setOn(false)
      speechSynthesis.speak(u)
    })
  }
  return (
    <div className="nx-stack heard">
      {canSpeak && <div><button type="button" className="nx-btn nx-btn--outline" onClick={play}>{on ? 'Playing. Press to start again' : 'Play'}</button></div>}
      {open || !canSpeak ? words : <details><summary>No sound? Show the words</summary>{words}</details>}
    </div>
  )
}

/** Records on the device only. Nothing is uploaded. */
export function Recorder() {
  const [state, setState] = useState<'idle' | 'recording' | 'blocked'>('idle')
  const [url, setUrl] = useState('')
  const recorder = useRef<MediaRecorder | null>(null)
  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])
  useEffect(() => () => recorder.current?.stream.getTracks().forEach((t) => t.stop()), [])

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const r = new MediaRecorder(stream)
      const parts: Blob[] = []
      r.ondataavailable = (e) => parts.push(e.data)
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        setUrl(URL.createObjectURL(new Blob(parts, { type: r.mimeType })))
        setState('idle')
      }
      recorder.current = r
      r.start()
      setState('recording')
    } catch { setState('blocked') }
  }
  return (
    <div className="nx-stack">
      <div className="nx-row">
        {state === 'recording'
          ? <button type="button" className="nx-btn" onClick={() => recorder.current?.stop()}>Stop recording</button>
          : <button type="button" className="nx-btn nx-btn--outline" onClick={() => void start()}>{url ? 'Record again' : 'Record yourself'}</button>}
        {url && state === 'idle' && <audio controls src={url} aria-label="Your recording" />}
      </div>
      <p className="nx-small nx-muted">{state === 'blocked' ? 'The microphone is not available. Allow it in your browser settings, then try again.' : 'Your recording stays on this device and is gone when you leave the page.'}</p>
    </div>
  )
}
