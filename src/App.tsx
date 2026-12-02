import { useEffect, useState } from 'react'
import './App.css'
import { policy, translations, type Language } from './content'

const Check = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>

function getInitialLanguage(): Language {
  const query = new URLSearchParams(window.location.search).get('lang')
  if (query === 'es' || query === 'en') return query
  try {
    const stored = window.localStorage.getItem('guineadev-language')
    if (stored === 'es' || stored === 'en') return stored
  } catch {
    // The preference remains session-only when storage is unavailable.
  }
  return window.navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es'
}

function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.htmlTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.metaDescription)

    const url = new URL(window.location.href)
    url.searchParams.set('lang', language)
    window.history.replaceState({}, '', url)

    try {
      window.localStorage.setItem('guineadev-language', language)
    } catch {
      // The selected language still works for the current session.
    }

    ;(['es', 'en'] as Language[]).forEach((locale) => {
      let link = document.querySelector<HTMLLinkElement>('link[hreflang="' + locale + '"]')
      if (!link) {
        link = document.createElement('link')
        link.rel = 'alternate'
        link.hreflang = locale
        document.head.appendChild(link)
      }
      const alternateUrl = new URL(window.location.href)
      alternateUrl.searchParams.set('lang', locale)
      link.href = alternateUrl.toString()
    })
  }, [language, t.htmlTitle, t.metaDescription])

  return (
    <>
      <a className="skip-link" href="#contenido">{t.ui.skip}</a>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label={t.ui.home}>
          <span className="brand-mark" aria-hidden="true">G</span><span>{policy.brand}</span>
        </a>
        <div className="header-tools">
          <div className="language-switcher" role="group" aria-label={t.ui.language}>
            <button type="button" className={language === 'es' ? 'active' : ''} aria-pressed={language === 'es'} onClick={() => setLanguage('es')}>ES</button>
            <span aria-hidden="true">/</span>
            <button type="button" className={language === 'en' ? 'active' : ''} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
          </div>
          <div className="header-meta">
            <span>{t.ui.version} {policy.version}</span>
            <button className="print-button" type="button" onClick={() => window.print()}>{t.ui.print}</button>
          </div>
        </div>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>{t.hero.title} <em>{t.hero.emphasis}</em></h1>
            <p className="hero-lead">{t.hero.lead}</p>
            <div className="hero-actions">
              <a className="primary-action" href="#alcance">{t.hero.action}</a>
              <span>{t.hero.updated}<br /><strong>{t.updated}</strong></span>
            </div>
          </div>
          <div className="hero-panel" aria-label={t.hero.panel}>
            <p className="panel-kicker">{t.hero.panel}</p>
            {t.hero.principles.map(([title, body]) => (
              <div className="principle" key={title}>
                <span className="check"><Check /></span>
                <div><strong>{title}</strong><small>{body}</small></div>
              </div>
            ))}
          </div>
        </section>

        <section className="plain-summary" aria-labelledby="resumen-title">
          <div><p className="section-number">{t.summary.eyebrow}</p><h2 id="resumen-title">{t.summary.title}</h2></div>
          <div className="summary-grid">
            {t.summary.cards.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
          </div>
        </section>

        <div className="document-layout">
          <aside className="toc" aria-label={t.ui.contents}>
            <p>{t.ui.contents}</p>
            <nav>{t.nav.map(([id, label]) => <a href={'#' + id} key={id}>{label}</a>)}</nav>
          </aside>

          <article className="policy-document">
            <section id="alcance">
              <p className="section-number">{t.scope.eyebrow}</p><h2>{t.scope.title}</h2>
              <p>{t.scope.body}</p>
              <div className="product-list">{t.scope.products.map((product) => <span key={product}>{product}</span>)}</div>
              <p className="note">{t.scope.note}</p>
            </section>

            <section id="responsables">
              <p className="section-number">{t.roles.eyebrow}</p><h2>{t.roles.title}</h2>
              <div className="role-grid">
                <div><h3>{t.roles.responsibleTitle}</h3><p>{t.roles.responsibleBefore} <strong>{policy.legalName}</strong>, {t.roles.responsibleAfter} <strong>{policy.address}</strong>.</p></div>
                <div><h3>{t.roles.processorTitle}</h3><p>{t.roles.processor}</p></div>
              </div>
              <p>{t.roles.note}</p>
            </section>

            <section id="datos">
              <p className="section-number">{t.data.eyebrow}</p><h2>{t.data.title}</h2>
              <div className="data-table" role="list">
                {t.data.categories.map(([title, body]) => <div role="listitem" key={title}><h3>{title}</h3><p>{body}</p></div>)}
              </div>
              <p className="note">{t.data.note}</p>
            </section>

            <section id="finalidades">
              <p className="section-number">{t.purposes.eyebrow}</p><h2>{t.purposes.title}</h2>
              <h3>{t.purposes.primary}</h3>
              <ul className="purpose-list">{t.purposes.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <h3>{t.purposes.secondary}</h3>
              <p>{t.purposes.secondaryBody}</p><p>{t.purposes.consent}</p>
            </section>

            <section id="transferencias">
              <p className="section-number">{t.sharing.eyebrow}</p><h2>{t.sharing.title}</h2>
              <p>{t.sharing.intro}</p>
              <ul className="purpose-list">{t.sharing.items.map(([title, body]) => <li key={title}><strong>{title}</strong> {body}</li>)}</ul>
              <p>{t.sharing.international}</p>
            </section>

            <section id="seguridad">
              <p className="section-number">{t.security.eyebrow}</p><h2>{t.security.title}</h2>
              <div className="split-callout">
                <div><h3>{t.security.securityTitle}</h3><p>{t.security.securityBody}</p></div>
                <div><h3>{t.security.retentionTitle}</h3><p>{t.security.retentionBody}</p></div>
              </div>
              <p>{t.security.close}</p>
            </section>

            <section id="derechos">
              <p className="section-number">{t.rights.eyebrow}</p><h2>{t.rights.title}</h2>
              <p>{t.rights.intro}</p>
              <div className="rights" aria-label="ARCO">{t.rights.labels.map(([letter, label]) => <span key={letter}><b>{letter}</b>{label}</span>)}</div>
              <h3>{t.rights.how}</h3>
              <p>{t.rights.requestBefore} <a href={'mailto:' + policy.privacyEmail + '?subject=' + encodeURIComponent(t.rights.subject)}>{policy.privacyEmail}</a> {t.rights.requestAfter}</p>
              <p>{t.rights.response}</p>
            </section>

            <section id="cuentas">
              <p className="section-number">{t.accounts.eyebrow}</p><h2>{t.accounts.title}</h2>
              <p>{t.accounts.firstBefore} <a href={'mailto:' + policy.privacyEmail}>{policy.privacyEmail}</a>{t.accounts.firstAfter}</p>
              <p>{t.accounts.retention}</p>
              <h3>{t.accounts.localTitle}</h3><p>{t.accounts.localBody}</p>
            </section>

            <section id="menores">
              <p className="section-number">{t.minors.eyebrow}</p><h2>{t.minors.title}</h2><p>{t.minors.body}</p>
            </section>

            <section id="cambios">
              <p className="section-number">{t.changes.eyebrow}</p><h2>{t.changes.title}</h2><p>{t.changes.body}</p>
            </section>

            <section id="contacto" className="contact-section">
              <p className="section-number">{t.contact.eyebrow}</p><h2>{t.contact.title}</h2>
              <p>{t.contact.intro}</p>
              <a className="contact-link" href={'mailto:' + policy.privacyEmail}>{policy.privacyEmail}</a>
              <dl>
                <div><dt>{t.contact.responsible}</dt><dd>{policy.legalName}, {t.contact.brandLine}</dd></div>
                <div><dt>{t.contact.address}</dt><dd>{policy.address}</dd></div>
                <div><dt>{t.contact.updated}</dt><dd>{t.updated}</dd></div>
              </dl>
            </section>
          </article>
        </div>
      </main>

      <footer>
        <a className="brand footer-brand" href="#inicio"><span className="brand-mark" aria-hidden="true">G</span><span>{policy.brand}</span></a>
        <p>{t.ui.footer}</p><p>© {new Date().getFullYear()} {policy.brand}</p>
      </footer>
    </>
  )
}

export default App
