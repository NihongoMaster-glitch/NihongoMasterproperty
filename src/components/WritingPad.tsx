import { useRef, useState, type PointerEvent } from 'react'

const MODES = ['Look', 'Trace', 'From memory'] as const

export function WritingPad({ char }: { char: string }) {
  const [mode, setMode] = useState<(typeof MODES)[number]>('Look')
  const [peek, setPeek] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const last = useRef<[number, number] | null>(null)

  const clear = () => {
    const c = canvas.current
    c?.getContext('2d')?.clearRect(0, 0, c.width, c.height)
    setPeek(false)
  }

  const point = (e: PointerEvent<HTMLCanvasElement>): [number, number] => {
    const r = e.currentTarget.getBoundingClientRect()
    return [((e.clientX - r.left) / r.width) * 352, ((e.clientY - r.top) / r.height) * 352]
  }
  const draw = (e: PointerEvent<HTMLCanvasElement>) => {
    const ctx = e.currentTarget.getContext('2d')
    if (!last.current || !ctx) return
    const p = point(e)
    ctx.strokeStyle = getComputedStyle(e.currentTarget).color
    ctx.lineWidth = 13
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(...last.current)
    ctx.lineTo(...p)
    ctx.stroke()
    last.current = p
  }
  return (
    <div className="nx-stack" style={{ justifyItems: 'start' }}>
      <div className="nx-row" role="group" aria-label="Writing step">
        {MODES.map((m) => <button key={m} type="button" className="nx-chip" aria-pressed={mode === m} onClick={() => { setMode(m); setPeek(false) }}>{m}</button>)}
      </div>
      <div className={`nx-square${mode === 'Look' ? '' : ' nx-square--trace'}`}>
        {(mode !== 'From memory' || peek) && <span lang="ja">{char}</span>}
        {mode !== 'Look' && (
          <canvas key={mode} ref={canvas} width={352} height={352} aria-label={`Write ${char} here`}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = point(e); draw(e) }}
            onPointerMove={draw} onPointerUp={() => { last.current = null }} onPointerCancel={() => { last.current = null }} />
        )}
      </div>
      {mode !== 'Look' && (
        <div className="nx-row">
          <button type="button" className="nx-btn nx-btn--outline" onClick={clear}>Clear</button>
          {mode === 'From memory' && <button type="button" className="nx-btn nx-btn--quiet" onClick={() => setPeek(!peek)}>{peek ? 'Hide' : 'Compare'}</button>}
        </div>
      )}
    </div>
  )
}
