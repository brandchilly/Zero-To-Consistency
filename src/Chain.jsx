import { useEffect, useRef } from 'react'
import { principle } from './content.js'

const Bar = ({ x, d }) => (
  <>
    <path className="gap" style={{ '--d': d }} pathLength="1" d={`M${x} 100H${x + 130}`} />
    <path className="bar" style={{ '--d': d }} pathLength="1" d={`M${x} 100H${x + 130}`} />
  </>
)
const Link = ({ x, d }) => (
  <rect style={{ '--d': d }} pathLength="1" x={x} y="45" width="190" height="110" rx="55" />
)

// Scroll position drives one CSS variable, --p (0 to 1). styles.css turns it into the drawing and the break.
export default function Chain() {
  const section = useRef(null)
  const chain = useRef(null)

  useEffect(() => {
    const el = section.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', 1)
      return
    }
    const pinned = matchMedia('(min-width: 900px) and (min-height: 700px)') // same query as .chain-section in styles.css
    let frame = 0
    const update = () => {
      frame = 0
      const vh = innerHeight
      const box = el.getBoundingClientRect()
      const p = pinned.matches
        ? ((vh * 0.4 - box.top) / (box.height - vh * 0.6)) * 1.15
        : (vh * 0.9 - chain.current.getBoundingClientRect().top) / (vh * 0.6)
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4))
    }
    const onScroll = () => { frame ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className="chain-section dark" id="principle" ref={section}>
      <div className="chain-stage wrap">
        <h2>The weakest-link principle that limits trading results.</h2>
        <svg className="chain" ref={chain} viewBox="0 20 1010 180" aria-hidden="true">
          <Link x={20} d={0} />
          <Link x={270} d={0.2} />
          <path style={{ '--d': 0.4 }} pathLength="1" d="M600 45H575A55 55 0 0 0 575 155H628" />
          <g className="broken">
            <path style={{ '--d': 0.4 }} pathLength="1" d="M600 45H655A55 55 0 0 1 655 155H628" />
            <Link x={770} d={0.6} />
            <Bar x={675} d={0.55} />
          </g>
          <Bar x={175} d={0.12} />
          <Bar x={425} d={0.32} />
          <path className="shard" style={{ '--x': '-14px', '--y': '34px' }} d="M598 40l16 5-9 14z" />
          <path className="shard" style={{ '--x': '12px', '--y': '52px' }} d="M612 48l12-6 2 13z" />
          <path className="shard" style={{ '--x': '4px', '--y': '30px' }} d="M622 148l15 4-10 11z" />
        </svg>
        <ul className="principle">
          {principle.map((line, i) => <li key={line} style={{ '--d': i * 0.2 }}>{line}</li>)}
        </ul>
      </div>
    </section>
  )
}
