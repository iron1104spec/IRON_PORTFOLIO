import { useState } from 'react'
import './App.css'
import HomePage from './pages/HomePage'

function FrontPage({ onEnter }) {
  return (
    <main className="front-page">

      <div className="particles" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <header className="front-top">
        <a href="#top" className="front-logo">
          A R R O N E<span>.</span>
        </a>

        <span className="front-label">
          CREATIVE PORTFOLIO — 2026
        </span>
      </header>

      <section className="front-hero">
        <h1 className="background-name">
          PORTFOLIO
        </h1>

        <div className="portrait">
          <img
            src="/images/arrone.png"
            alt="Portrait of Arrone Caagbay"
          />
        </div>

        <div className="front-intro">
          <p>VIDEO EDITOR</p>
          <h2>Every frame tells a story.</h2>
        </div>
      </section>

      <footer className="front-bottom">
        <span>BASED IN THE PHILIPPINES</span>

        <button
          className="enter-button"
          onClick={onEnter}
        >
          ENTER PORTFOLIO <span>↗</span>
        </button>

        <span>01 / 02</span>
      </footer>

    </main>
  )
}

function App() {
  const [entered, setEntered] = useState(false)

  return (
    <div className={entered ? 'page-entered' : 'page-opening'}>
      {!entered ? (
        <FrontPage onEnter={() => setEntered(true)} />
      ) : (
        <HomePage />
      )}
    </div>
  )
}

export default App
