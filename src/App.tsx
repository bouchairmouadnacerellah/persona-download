import { useEffect, useState } from 'react'
import { LOGO_ICON, OFFICIAL_URL, SUPPORT_EMAIL, isQrSafe } from './config'
import { LANGS, detectLang, dict, saveLang } from './i18n'
import type { Lang } from './i18n'
import { Aurora } from './components/Aurora'
import { BlurText } from './components/BlurText'
import { Faq } from './components/Faq'
import { Icon } from './components/Icon'
import { QrCard } from './components/QrCard'
import { QRCodeSVG } from 'qrcode.react'

const NAV = ['home', 'about', 'features', 'download', 'help'] as const

function Heading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-dim">{intro}</p>}
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(detectLang)
  const [menu, setMenu] = useState(false)
  const t = dict[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.desc)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.meta.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t.meta.desc)
    saveLang(lang)
  }, [lang, t])

  const langButtons = (
    <div role="group" aria-label={t.ui.language} className="flex overflow-hidden rounded-xl border border-line">
      {LANGS.map((l) => (
        <button key={l.code} type="button" lang={l.code} aria-pressed={lang === l.code}
          onClick={() => setLang(l.code)}
          className={`px-3 py-1.5 text-sm ${lang === l.code ? 'bg-violet text-ink font-semibold' : 'text-dim hover:text-white'}`}>
          {l.label}
        </button>
      ))}
    </div>
  )

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink">{t.skip}</a>

      <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#home" className="flex items-center gap-3">
            <img src={LOGO_ICON} alt="" width={36} height={36} className="h-9 w-9 rounded-xl" />
            <span className="font-display text-xl tracking-wide text-white">PERSONA</span>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
            {NAV.map((k) => (<a key={k} href={`#${k}`} className="text-dim hover:text-white">{t.nav[k]}</a>))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            {langButtons}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-violet px-4 py-2 font-semibold text-ink hover:bg-white">
              <Icon name="download" size={18} />{t.cta.download}
            </a>
          </div>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-violet px-3 py-2 text-sm font-semibold text-ink hover:bg-white lg:hidden">
            <Icon name="download" size={17} />{t.cta.download}
          </a>
          <button type="button" className="rounded-lg p-2 text-mist lg:hidden" aria-expanded={menu} aria-controls="mobile-menu"
            aria-label={menu ? t.ui.closeMenu : t.ui.openMenu} onClick={() => setMenu(!menu)}>
            <Icon name={menu ? 'x' : 'menu'} size={24} />
          </button>
        </div>
        {menu && (
          <div id="mobile-menu" className="border-t border-line px-5 pb-5 pt-3 lg:hidden">
            <nav aria-label="Main" className="flex flex-col">
              {NAV.map((k) => (<a key={k} href={`#${k}`} onClick={() => setMenu(false)} className="py-3 text-lg text-mist">{t.nav[k]}</a>))}
            </nav>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {langButtons}
              <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)} className="inline-flex items-center gap-2 rounded-xl bg-violet px-4 py-2 font-semibold text-ink">
                <Icon name="download" size={18} />{t.cta.download}
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="main">
        <section id="home" className="relative isolate overflow-hidden">
          <Aurora />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-16 md:grid-cols-[1.15fr_.85fr] md:pt-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-4 py-1.5 text-sm text-mint">
                <span className="h-2 w-2 rounded-full bg-mint" aria-hidden="true" />{t.hero.badge}
              </p>
              <h1 className="font-display mt-6 text-5xl leading-[1.08] text-white sm:text-6xl">
                <BlurText text={t.hero.title} />
              </h1>
              <p className="mt-6 max-w-xl text-lg text-dim">{t.hero.desc}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-violet px-6 py-3.5 text-lg font-semibold text-ink shadow-lg shadow-violet/20 transition-transform hover:-translate-y-0.5 hover:bg-white">
                  <Icon name="download" />{t.cta.install}
                </a>
                <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line px-6 py-3.5 text-lg font-semibold text-mist hover:border-violet">
                  {t.cta.visit}<Icon name="external" size={18} />
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-8 rounded-full bg-violet/10 blur-3xl" aria-hidden="true" />
              <div className="relative rounded-3xl border border-line bg-panel/90 p-5 shadow-2xl backdrop-blur sm:p-6">
                <div className="flex items-center gap-3">
                  <img src={LOGO_ICON} alt="PERSONA" width={48} height={48} className="h-12 w-12 rounded-xl" />
                  <div><p className="font-display text-xl text-white">PERSONA</p><p className="text-sm text-dim">{t.hero.badge}</p></div>
                </div>
                <div className="mx-auto mt-5 w-fit rounded-2xl bg-white p-3 shadow-[0_0_45px_-16px_rgba(139,108,240,.8)]">
                  {isQrSafe(OFFICIAL_URL) ? <QRCodeSVG value={OFFICIAL_URL} size={172} level="M" title={t.qr.title} /> : <span className="text-sm text-neutral-700">{t.qr.unavailable}</span>}
                </div>
                <p className="mt-4 text-center text-sm text-mist">{t.qr.instruction}</p>
                <p className="mt-1 text-center text-xs text-dim">{t.hero.installHint}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">{t.about.title}</h2>
              <p className="mt-5 text-xl text-mist">{t.about.intro}</p>
            </div>
            <dl className="divide-y divide-line border-y border-line">
              {t.about.blocks.map((b) => (
                <div key={b.h} className="py-6">
                  <dt className="text-lg font-semibold text-white">{b.h}</dt>
                  <dd className="mt-2 text-dim">{b.p}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="features" className="border-y border-line bg-panel/40">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <Heading title={t.features.title} intro={t.features.intro} />
            <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {t.features.items.map((f) => (
                <li key={f.t} className="bg-ink p-7 transition-colors hover:bg-panel">
                  <Icon name={f.icon} size={26} className="text-mint" />
                  <h3 className="mt-4 text-xl font-semibold text-white">{f.t}</h3>
                  <p className="mt-2 text-dim">{f.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="download" className="relative mx-auto max-w-6xl px-5 py-12">
          <QrCard t={t.qr} />
        </section>

        <section id="install" className="mx-auto max-w-6xl px-5 pb-20">
          <Heading title={t.install.title} intro={t.install.intro} />
          <div className="grid gap-6 md:grid-cols-3">
            {[t.install.android, t.install.ios, t.install.desktop].map((p) => (
              <div key={p.t} className="rounded-2xl border border-line bg-panel/60 p-6">
                <h3 className="text-xl font-semibold text-white">{p.t}</h3>
                <ol className="mt-4 list-decimal space-y-3 ps-5 text-dim marker:text-mint">
                  {p.steps.map((s) => (<li key={s}>{s}</li>))}
                </ol>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-dim">{t.install.note}</p>
        </section>

        <section className="border-y border-line bg-panel/40">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-3xl text-white sm:text-4xl">{t.official.title}</h2>
              <p className="mt-2 text-dim">{t.official.desc}</p>
              <p dir="ltr" className="mt-2 text-start text-mint">{OFFICIAL_URL}</p>
            </div>
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-violet px-6 py-3.5 text-lg font-semibold text-ink hover:bg-white">
              {t.cta.visit}<Icon name="external" size={18} />
            </a>
          </div>
        </section>

        <section id="help" className="mx-auto max-w-4xl px-5 py-20">
          <Heading title={t.help.title} intro={t.help.intro} />
          <Faq key={lang} items={t.help.faqs} />
          {SUPPORT_EMAIL && (
            <p className="mt-8"><a className="text-mint underline" href={`mailto:${SUPPORT_EMAIL}`}>{t.support}</a></p>
          )}
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={LOGO_ICON} alt="" width={36} height={36} className="h-9 w-9 rounded-xl" />
              <span className="font-display text-xl text-white">PERSONA</span>
            </div>
            <p className="mt-3 max-w-sm text-dim">{t.footer.desc}</p>
            <p className="mt-2 max-w-sm text-sm text-dim">{t.footer.note}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-2">
            {NAV.map((k) => (<a key={k} href={`#${k}`} className="text-dim hover:text-white">{t.nav[k]}</a>))}
          </nav>
          <div className="flex flex-col items-start gap-3">
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-mint hover:text-white">
              {t.cta.visit}<Icon name="external" size={16} />
            </a>
            {langButtons}
          </div>
        </div>
        <p className="border-t border-line px-5 py-5 text-center text-sm text-dim">
          © {new Date().getFullYear()} PERSONA. {t.footer.rights} {t.footer.care}
        </p>
      </footer>
    </>
  )
}
