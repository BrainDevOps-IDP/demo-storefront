import { content } from './content'

export default function App() {
  return (
    <>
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
