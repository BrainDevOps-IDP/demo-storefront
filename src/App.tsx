import { useEffect, useState } from 'react'
import { content, setLanguage } from './content'

export default function App() {
  const [isDark, setIsDark] = useState(false)
  const [lang, setLang] = useState<'en' | 'es'>('en')

  // Apply dark mode class to root element
  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [isDark])

  // Switch language content
  useEffect(() => {
    setLanguage(lang)
  }, [lang])

  return (
    <>
      {/* Language selector */}
      <nav className="lang-selector" aria-label="language selector">
        <button onClick={() => setLang('en')} disabled={lang === 'en'}>EN</button>
        <button onClick={() => setLang('es')} disabled={lang === 'es'}>ES</button>
        <button onClick={() => setIsDark(!isDark)} aria-label="toggle dark mode">
          {isDark ? 'Light' : 'Dark'}
        </button>
      </nav>
      {content.banner && (
        <div className="banner" role="status">
          {content.banner}
        </div>
      )}
      <nav className="nav">
        <span className="brand">{content.brand}</span>
      </nav>
      <main>
        <section className="hero">
          <h1>{content.hero.title}</h1>
          <p>{content.hero.subtitle}</p>
          <a className="cta" href="#features">
            {content.hero.cta}
          </a>
        </section>
        <section className="features" id="features">
          {content.features.map((f) => (
            <article className="card" key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </section>
      </main>
      <footer className="footer">{content.footer}</footer>
    </>
  )
}
