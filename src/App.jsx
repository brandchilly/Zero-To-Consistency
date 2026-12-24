import { useEffect } from 'react'
import Chain from './Chain.jsx'
import Diagnosis from './Diagnosis.jsx'
import LegalPage from './LegalPage.jsx'
import * as legal from './legal.js'
import { blockers, call, disclaimerPoints, ebook, email, privacyPoints, sebiDisclaimer } from './content.js'

// Where the site is hosted: / locally or on its own domain, /Zero-To-Consistency/ on github.io.
const base = import.meta.env.BASE_URL

const Arrow = () => (
  <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l15 15M19 7v12H7" /></svg>
)
const Button = ({ children, ...link }) => <a className="btn" {...link}>{children}<Arrow /></a>
const Disclaimer = () => <p className="disclaimer"><strong>Disclaimer.</strong> {sebiDisclaimer}</p>

function PolicyCards({ title, points, href, link, className }) {
  return (
    <div className="policy">
      <div className="policy-head" data-reveal>
        <h3>{title}</h3>
        <a className="text-link" href={href}>{link}</a>
      </div>
      <ul className="cards">
        {points.map((point, i) => (
          <li key={point.title} className={`card ${className}`} data-reveal style={{ '--i': i }}>
            <h4>{point.title}</h4>
            <p>{point.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Home() {
  useEffect(() => {
    // The browser looks for #call before React has drawn it, so links from policy pages need this.
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('in')
        observer.unobserve(entry.target)
      }
      // The huge top margin counts anything already scrolled past as seen, so a fast flick never leaves gaps.
    }, { rootMargin: '99999px 0px -12% 0px' })
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <section className="hero dark">
        <div className="hero-copy wrap">
          <p className="label">Trading psychology education</p>
          <h1>
            <span>You <mark>Don’t Need</mark> Another Trading Strategy</span>{' '}
            <span>You <mark>Need A Diagnosis</mark> of the Weakest Link In Your Trading System</span>
          </h1>
          <p className="lead">Dr. Divyang Patel, trading psychology coach and founder of Zero&nbsp;To&nbsp;Consistency.</p>
          <Button href="#call">See the 1:1 call</Button>
        </div>
        <Diagnosis />
      </section>

      <aside className="band" aria-label="Disclaimer"><div className="wrap"><Disclaimer /></div></aside>

      <section className="blocking wrap" id="blocking">
        <h2 data-reveal>What’s <mark>blocking</mark> your consistent profits</h2>
        <p className="intro" data-reveal>Over time, I’ve observed that trading inconsistency almost always traces back to six core problem areas.</p>
        <ol className="cards">
          {blockers.map((blocker, i) => (
            <li key={blocker.title} className="card dark" data-reveal style={{ '--i': i % 3, '--n': i }}>
              <span className="number" aria-hidden="true">{i + 1}</span>
              <h3>{blocker.title}</h3>
              <ul>{blocker.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </li>
          ))}
        </ol>
      </section>

      <Chain />

      <section className="policies wrap" id="policies">
        <h2 data-reveal>Know this <mark>first.</mark></h2>
        <PolicyCards className="dark" title="Disclaimer" points={disclaimerPoints} href={base + 'disclaimer'} link="Read the full disclaimer" />
        <PolicyCards className="cream" title="Privacy" points={privacyPoints} href={base + 'privacy'} link="Read the full privacy policy" />
      </section>

      <section className="ebook cream" id="ebook">
        <div className="wrap ebook-grid">
          <div className="cover" data-reveal>
            <img src={base + 'ebook-cover.webp'} width="900" height="1600" loading="lazy" alt="Ebook cover: Identify the Weakest Link in Your Trading System, by Dr. Divyang Patel" />
          </div>
          <div>
            <h2 data-reveal>Start with the <mark>ebook.</mark></h2>
            <ul className="inside">
              {ebook.inside.map((part, i) => (
                <li key={part.title} className="card" data-reveal style={{ '--i': i }}>
                  <h3>{part.title}</h3>
                  <p>{part.text}</p>
                </li>
              ))}
            </ul>
            <div className="download" data-reveal>
              <Button href={base + ebook.file} download>Download the ebook</Button>
              <p>{ebook.details}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="call dark" id="call">
        <div className="wrap call-grid">
          <div data-reveal>
            <h2>Talk it through, one to one.</h2>
            <p>We look at your trading behaviour and mindset: what triggers you, where you hesitate and which habit to work on first.</p>
            <p>We do not discuss which stocks to buy or sell.</p>
          </div>
          <div className="call-card" data-reveal>
            <h3>1:1 diagnostic call</h3>
            <p className="facts">{call.duration} · {call.price}</p>
            <Button href={call.url}>{call.button}</Button>
            <Disclaimer />
          </div>
        </div>
      </section>

      <section className="who" id="who">
        <div className="wrap who-grid">
          <div className="who-photo" data-reveal>
            <div className="wordmark" aria-hidden="true"><span>CONSISTENCY</span></div>
            <img src={base + 'portrait.webp'} width="900" height="1972" loading="lazy" alt="Dr. Divyang Patel" />
          </div>
          <div data-reveal>
            <h2>Who <mark>I am</mark></h2>
            <h3>Dr. Divyang Patel (Ph.D)</h3>
            <p className="role">Trading psychology coach and founder of Zero&nbsp;To&nbsp;Consistency</p>
            <p>I hold a PhD in Mechanical Engineering and have over 15 years of teaching experience. I have spent five years researching the root causes behind trading inconsistency.</p>
            <p>I help you identify the weakest link in your trading psychology: consistency, emotional control, discipline and execution mistakes.</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const page = location.pathname.replace(/\/(index\.html)?$/, '').split('/').pop()
  const doc = Object.hasOwn(legal, page) ? legal[page] : null
  return (
    <>
      <header className="site-header dark">
        <div className="wrap">
          <a href={base} aria-label="Zero To Consistency, home">
            <picture>
              <source media="(min-width: 700px)" srcSet={base + 'logo.svg'} width="706" height="78" />
              <img src={base + 'logo-phone.svg'} width="326" height="68" alt="" />
            </picture>
          </a>
          <a className="btn" href={base + '#call'}>Book a call</a>
        </div>
      </header>
      {doc ? <LegalPage doc={doc} /> : <Home />}
      <footer className="dark">
        <div className="wrap">
          <Disclaimer />
          <nav aria-label="Policies">
            <a href={base + 'disclaimer'}>Disclaimer</a>
            <a href={base + 'privacy'}>Privacy policy</a>
            <a href={base + 'terms'}>Terms</a>
            <a href={base + 'refunds'}>Refund policy</a>
            <a href={`mailto:${email}`}>{email}</a>
          </nav>
          <img src={base + 'logo.svg'} width="706" height="78" alt="Zero To Consistency" loading="lazy" />
          <p className="copyright">© 2026 Zero To Consistency</p>
        </div>
      </footer>
    </>
  )
}
