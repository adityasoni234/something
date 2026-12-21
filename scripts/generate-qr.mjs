/**
 * Saves the QR code that opens the website as images you can print or send:
 *   qr/until-we-meet-again-qr.png   (high resolution)
 *   qr/until-we-meet-again-qr.svg   (sharp at any size, for print shops)
 *
 * Run with:  npm run qr
 * The address comes from siteConfig.qr.url. A designed card is also
 * available on the website itself at /qr.
 */
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import QRCode from 'qrcode'
import { siteConfig } from '../src/data/siteConfig.js'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, 'qr')
mkdirSync(outDir, { recursive: true })

const url = siteConfig.qr.url
const options = { errorCorrectionLevel: 'H', margin: 2, color: { dark: '#493B37', light: '#FFFFFF' } }

await QRCode.toFile(path.join(outDir, 'until-we-meet-again-qr.png'), url, { ...options, width: 1200 })
await QRCode.toFile(path.join(outDir, 'until-we-meet-again-qr.svg'), url, { ...options, type: 'svg' })
console.log(`✓ QR codes for ${url} saved in qr/`)
