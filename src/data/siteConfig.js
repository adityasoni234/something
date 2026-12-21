/* ============================================================================
 *  UNTIL WE MEET AGAIN — SITE CONFIGURATION
 *  ---------------------------------------------------------------------------
 *  The whole website is one page: a bouquet that blooms into
 *  "We'll miss you, Nidhi". Change any words here and save.
 *  Write {name} or {from} anywhere and it is filled in automatically.
 * ========================================================================== */

export const siteConfig = {
  /* ---------------------------------------------------------------- PEOPLE */
  recipient: {
    name: 'Nidhi', // [RECIPIENT_NAME]
  },
  from: 'Monal', // [YOUR_NAMES] — who is this from?

  /* ------------------------------------------------------------------ SITE */
  site: {
    title: 'Until We Meet Again',
  },

  /* --------------------------------------------------------------- BOUQUET */
  // A bouquet grows and blooms, then the words appear. Tapping it showers
  // petals and starts the music.
  bouquet: {
    eyebrow: 'A bouquet, just for you',
    line1: 'We’ll miss you,',
    line2: '{name}',
    subtitle: 'Some chapters end, but the memories never do.',
    signature: 'With love — {from} & the team',
    tag: 'for {name} ♡', // the little card hanging from the ribbon
    hint: 'tap the bouquet ✿',
    hintAfter: 'tap again for more petals ✿',
  },

  /* ------------------------------------------------------------- QR CODE */
  // Open  /qr  on the website (e.g. https://monal-d8048.web.app/qr) to see,
  // print or download the QR card. Run `npm run qr` to save it as an image.
  qr: {
    url: 'https://monal-d8048.web.app',
    title: 'Scan me, {name}',
    note: 'A little something from {from}',
  },

  /* ------------------------------------------- MUSIC */
  music: {
    // A gentle, royalty-free piano loop generated for this site is included.
    // Replace with your own file, e.g. "/music/our-song.mp3".
    src: '/music/until-we-meet-again.mp3',
    title: 'Until We Meet Again',
    artist: 'Original piano loop',
    volume: 0.5, // 0 = silent, 1 = loudest
    autoStartOnOpen: true, // starts softly on the first tap of the bouquet (never before a tap)
  },
}

/* ---------------------------------------------------------------------------
 *  Helpers used by the components (you do not need to edit below this line)
 * ------------------------------------------------------------------------- */
export function fill(text = '') {
  return String(text)
    .replaceAll('{name}', siteConfig.recipient.name)
    .replaceAll('{from}', siteConfig.from)
}

export default siteConfig
