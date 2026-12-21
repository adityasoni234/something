# Until We Meet Again

A one-page farewell for Nidhi: an animated bouquet grows, blooms and reveals
**“We’ll miss you, Nidhi”**. Tapping the bouquet showers petals and starts a
soft piano loop.

Live: https://monal-d8048.web.app · QR card: https://monal-d8048.web.app/qr

## Run locally

```bash
npm install
npm run dev
```

## Change the words

Everything is in `src/data/siteConfig.js` (the `bouquet` section).
`{name}` and `{from}` are filled in automatically.

## Deploy

```bash
npm run build && firebase deploy --only hosting
```

## Other scripts

- `npm run qr` — saves the QR code to `qr/` as PNG and SVG
- `npm run music` — regenerates the original piano loop

## Structure

```
src/
  App.jsx                 page shell (+ /qr card)
  components/
    BouquetPage.jsx       the page: bouquet + words
    Bouquet.jsx           the animated SVG bouquet
    Confetti.jsx          petal shower on tap
    FloatingPetals.jsx    drifting background petals
    MusicPlayer.jsx       small music control
    SparkleCursor.jsx     sparkle trail (desktop)
    QrCard.jsx            printable QR card at /qr
    Decorations.jsx       stars, petals, sprigs
  data/siteConfig.js      all text
  hooks/useMusic.jsx      shared audio player
  assets/                 music + textures (served from /)
```
