import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { OFFICIAL_URL, isQrSafe } from '../config'
import type { Dict } from '../i18n'
import { Icon } from './Icon'

export function QrCard({ t }: { t: Dict['qr'] }) {
  const [copied, setCopied] = useState(false)
  const safe = isQrSafe(OFFICIAL_URL)

  async function copy() {
    try {
      await navigator.clipboard.writeText(OFFICIAL_URL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.prompt(t.copy, OFFICIAL_URL)
    }
  }

  return (
    <div className="grid items-center gap-10 rounded-3xl border border-line bg-panel/80 p-6 backdrop-blur sm:p-10 md:grid-cols-[auto_1fr]">
      <div className="mx-auto rounded-2xl bg-white p-4 shadow-[0_0_60px_-10px_rgba(139,108,240,.6)]">
        {safe ? (
          <QRCodeSVG value={OFFICIAL_URL} size={216} level="M" marginSize={0} title={t.title} />
        ) : (
          <p className="flex h-[216px] w-[216px] items-center justify-center p-4 text-center text-sm text-neutral-700">{t.unavailable}</p>
        )}
      </div>
      <div>
        <h3 className="font-display text-3xl leading-tight text-white">{t.title}</h3>
        <p className="mt-3 max-w-md text-lg text-mist">{t.instruction}</p>
        <p className="mt-2 max-w-md text-dim">{t.hint}</p>
        <p dir="ltr" className="mt-4 break-all text-start text-sm text-mint">{OFFICIAL_URL}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-violet px-5 py-3 font-semibold text-ink hover:bg-white">
            {t.open}<Icon name="external" size={18} />
          </a>
          <button type="button" onClick={copy}
            className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 font-semibold text-mist hover:border-violet">
            <Icon name={copied ? 'check' : 'copy'} size={18} />
            <span role="status">{copied ? t.copied : t.copy}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
