import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Download, Printer, ExternalLink } from 'lucide-react'
import { siteConfig, fill } from '../data/siteConfig'
import { FloralSprig, Star } from './Decorations'

/**
 * Printable QR card — open /qr on the website.
 * Print it, put it in a gift, or send the downloaded image to Nidhi.
 */
export default function QrCard() {
  const { qr } = siteConfig
  const [svg, setSvg] = useState('')

  useEffect(() => {
    QRCode.toString(qr.url, { type: 'svg', margin: 0, errorCorrectionLevel: 'H', color: { dark: '#493B37', light: '#0000' } })
      .then(setSvg)
      .catch(() => setSvg(''))
  }, [qr.url])

  const downloadCard = async () => {
    await document.fonts.ready
    const W = 1200
    const H = 1700
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const c = canvas.getContext('2d')
    c.fillStyle = '#F5EDE3'
    c.fillRect(0, 0, W, H)
    c.strokeStyle = 'rgba(184,169,154,.8)'
    c.lineWidth = 2
    c.strokeRect(50, 50, W - 100, H - 100)
    c.strokeRect(66, 66, W - 132, H - 132)
    c.textAlign = 'center'
    c.fillStyle = '#814B58'
    c.font = '500 30px "DM Sans", sans-serif'
    c.fillText('UNTIL  WE  MEET  AGAIN', W / 2, 200)
    c.font = '150px Allura, cursive'
    c.fillText(fill(qr.title), W / 2, 400)
    // QR on a white tile
    c.fillStyle = '#FFFDF8'
    c.fillRect(W / 2 - 340, 500, 680, 680)
    const qrCanvas = document.createElement('canvas')
    await QRCode.toCanvas(qrCanvas, qr.url, { width: 600, margin: 0, errorCorrectionLevel: 'H', color: { dark: '#493B37', light: '#FFFDF8' } })
    c.drawImage(qrCanvas, W / 2 - 300, 540, 600, 600)
    c.fillStyle = '#493B37'
    c.font = 'italic 46px "Cormorant Garamond", serif'
    c.fillText(fill(qr.note), W / 2, 1320)
    c.fillStyle = '#B8A99A'
    c.font = '400 28px "DM Sans", sans-serif'
    c.fillText('Open your camera and point it at the code', W / 2, 1400)
    c.fillStyle = '#D9A7A7'
    c.font = '60px serif'
    c.fillText('♡', W / 2, 1530)
    const a = document.createElement('a')
    a.download = 'until-we-meet-again-qr-card.png'
    a.href = canvas.toDataURL('image/png')
    a.click()
  }

  const downloadQr = async () => {
    const url = await QRCode.toDataURL(qr.url, { width: 1200, margin: 2, errorCorrectionLevel: 'H', color: { dark: '#493B37', light: '#FFFFFF' } })
    const a = document.createElement('a')
    a.download = 'until-we-meet-again-qr.png'
    a.href = url
    a.click()
  }

  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-ivory px-6 py-14 print:bg-white print:py-0">
      <div className="paper relative w-full max-w-md px-8 pb-12 pt-12 text-center shadow-[0_40px_80px_-40px_rgba(73,59,55,.6)] print:shadow-none">
        <div className="pointer-events-none absolute inset-3 border border-taupe/40" />
        <Star className="absolute left-7 top-7 h-3 w-3 text-rose" />
        <Star className="absolute bottom-7 right-7 h-3 w-3 text-rose" />
        <p className="eyebrow">Until We Meet Again</p>
        <h1 className="mt-4 font-script text-6xl leading-none text-burgundy">{fill(qr.title)}</h1>
        <div className="mx-auto mt-8 w-[min(70vw,260px)] bg-ivory p-4 shadow-[inset_0_0_0_1px_rgba(184,169,154,.5)]">
          {svg ? (
            <div className="aspect-square [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} role="img" aria-label={`QR code for ${qr.url}`} />
          ) : (
            <div className="aspect-square" />
          )}
        </div>
        <p className="mt-7 font-serif text-xl italic text-espresso/80">{fill(qr.note)}</p>
        <p className="mt-2 text-[0.62rem] uppercase tracking-[0.25em] text-taupe">Open your camera and point it at the code</p>
        <FloralSprig className="mx-auto mt-6 h-12 w-9 text-rose" />
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3 print:hidden">
        <button type="button" className="btn-elegant" onClick={downloadCard}>
          <Download size={14} /> Download card
        </button>
        <button type="button" className="btn-ghost" onClick={downloadQr}>
          <Download size={14} /> QR only
        </button>
        <button type="button" className="btn-ghost" onClick={() => window.print()}>
          <Printer size={14} /> Print
        </button>
        <a className="btn-ghost" href="/">
          <ExternalLink size={14} /> Open the site
        </a>
      </div>
      <p className="mt-4 text-xs text-espresso/50 print:hidden">Links to {qr.url}</p>
    </main>
  )
}
