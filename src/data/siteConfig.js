/* ============================================================================
 *  UNTIL WE MEET AGAIN — SITE CONFIGURATION
 *  ---------------------------------------------------------------------------
 *  This is the ONLY file you need to edit to personalise the whole website.
 *
 *  HOW TO EDIT (no coding knowledge needed):
 *   1. Change the text between the quotes "like this". Keep the quotes.
 *   2. Anything in [SQUARE_BRACKETS] is a placeholder waiting for you.
 *   3. Write {name} anywhere and it becomes the recipient's name automatically.
 *   4. PHOTOS: put your pictures in  src/assets/images/  and write the path
 *      as "/images/your-file.jpg". Until then, beautiful placeholder photos
 *      from the internet are used.
 *   5. MUSIC: put a royalty-free song in  src/assets/music/  and update
 *      music.src below, e.g. "/music/our-song.mp3".
 *   6. Save the file — the website refreshes by itself while `npm run dev`
 *      is running.
 *
 *  Photo "ratio" values keep the layout perfectly still while photos load.
 *  Use the shape of your photo: "4/5" portrait · "3/4" tall · "1/1" square ·
 *  "4/3" landscape · "3/2" wide.
 * ========================================================================== */

// Small helper so placeholder photos are easy to spot and swap.
// Replace  photo(65)  with  "/images/photo-01.jpg"  once you have real photos.
const photo = (id, w = 1000, h = 1250) => `https://picsum.photos/id/${id}/${w}/${h}`

export const siteConfig = {
  /* ---------------------------------------------------------------- PEOPLE */
  recipient: {
    name: 'Nidhi', // [RECIPIENT_NAME]
    nickname: '[NICKNAME]', // used in a few handwritten notes, e.g. "Annie"
  },
  from: 'Monal', // [YOUR_NAMES] — who is this from?

  /* ------------------------------------------------------------------ SITE */
  site: {
    title: 'Until We Meet Again',
    tagline: 'Some chapters end, but the memories never do.',
    edition: 'Vol. 01 — A Farewell Edition',
    date: '[FAREWELL_DATE]', // e.g. "December 2026"
    alternateMessages: [
      'Every goodbye carries a little piece of forever.',
      'Distance changes places, never memories.',
      'The best people leave beautiful footprints.',
      'Not an ending, just another beautiful beginning.',
    ],
  },

  /* ------------------------------------------------ 1. OPENING BOUQUET */
  // The first screen: a bouquet grows and blooms, then the words appear.
  bouquet: {
    eyebrow: 'A bouquet, just for you',
    line1: 'We’ll miss you,',
    line2: '{name}',
    subtitle: 'Some chapters end, but the memories never do.',
    signature: 'With love — {from} & the team',
    tag: 'for {name} ♡', // the little card hanging from the ribbon
    button: 'Open your memories',
    hint: 'tap the bouquet ✿',
  },

  /* ------------------------------------------------------------- QR CODE */
  // Open  /qr  on the website (e.g. https://monal-d8048.web.app/qr) to see,
  // print or download the QR card. Run `npm run qr` to save it as an image.
  qr: {
    url: 'https://monal-d8048.web.app',
    title: 'Scan me, {name}',
    note: 'A little something from {from}',
  },

  /* -------------------------------------------------------------- 2. HERO */
  hero: {
    eyebrow: 'A collection of moments',
    title: 'Until We Meet Again',
    subtitle:
      'A collection of moments, smiles, chaos, laughter and memories that will always have a place in our hearts.',
    forLabel: 'Written for',
    image: photo(65, 1100, 1400), // [PHOTO_HERO]
    imageAlt: 'A warm portrait in golden light',
    secondImage: photo(129, 700, 800), // [PHOTO_HERO_SMALL]
    secondImageAlt: 'Two friends on a bench at sunset',
    annotation: 'the one who made every ordinary day better ♡', // handwritten note
    scrollText: 'Scroll to relive the memories',
  },

  /* ---------------------------------------------- 3. CHAPTER ONE — GALLERY */
  gallery: {
    chapter: 'Chapter One',
    label: 'The Little Things',
    title: 'It was never just about the moments.',
    intro:
      'It was the coffee that went cold because we were talking too much, the photos nobody was ready for, and the way every plan somehow became a story.',
    // style: "polaroid" (white frame + handwriting) or "editorial" (clean magazine look)
    photos: [
      { src: photo(129), ratio: '4/5', style: 'editorial', title: 'Golden hour company', date: '[DATE] · Spring', caption: '[MEMORY_DESCRIPTION] — the evening we talked until the sun gave up.', note: 'best seats in town' },
      { src: photo(64), ratio: '1/1', style: 'polaroid', title: 'Wildflower season', date: '[DATE]', caption: 'Picking flowers we could not name, pretending we were in a film.', note: 'main character energy' },
      { src: photo(431), ratio: '3/4', style: 'editorial', title: 'Our usual table', date: '[DATE]', caption: 'Two coffees, one shared dessert and approximately four hundred stories.' },
      { src: photo(660), ratio: '4/5', style: 'polaroid', title: 'Little sparks', date: '[DATE] · Diwali', caption: 'Writing wishes in the air and laughing when they disappeared.', note: 'make a wish!' },
      { src: photo(1011), ratio: '4/3', style: 'editorial', title: 'The quiet adventure', date: '[DATE]', caption: 'Still water, loud laughter and absolutely no sense of direction.' },
      { src: photo(885), ratio: '1/1', style: 'polaroid', title: 'Words we kept', date: '[DATE]', caption: 'Every letter, every note, every badly drawn doodle — kept.', note: 'ink & inside jokes' },
      { src: photo(360), ratio: '3/4', style: 'editorial', title: 'Soft afternoons', date: '[DATE]', caption: 'The days that asked for nothing and still gave us everything.' },
      { src: photo(823), ratio: '4/5', style: 'polaroid', title: 'Caught in the act', date: '[DATE]', caption: 'The photographer, finally photographed.', note: 'say cheese!' },
      { src: photo(777), ratio: '3/4', style: 'editorial', title: 'Sunset debriefs', date: '[DATE]', caption: 'Where the big conversations always seemed to happen.' },
      { src: photo(42), ratio: '4/3', style: 'polaroid', title: 'The corner café', date: '[DATE]', caption: 'Our unofficial second home.', note: 'same order, always' },
      { src: photo(524), ratio: '4/5', style: 'editorial', title: 'Platforms & promises', date: '[DATE]', caption: 'Every journey felt shorter with you narrating it.' },
      { src: photo(1080), ratio: '1/1', style: 'polaroid', title: 'Sweet little things', date: '[DATE]', caption: 'Snacks were never optional.', note: 'for the road' },
    ],
  },

  /* ------------------------------------------- 4. CHAPTER TWO — TIMELINE */
  timeline: {
    chapter: 'Chapter Two',
    label: 'Memories That Stay',
    title: 'A map of everything that happened in between.',
    intro: 'Tap any moment to open it. Some of these we will be telling for years.',
    events: [
      { title: 'The First Hello', date: '[DATE_OF_FIRST_MEETING]', image: photo(42, 1000, 750), description: '[MEMORY_DESCRIPTION] — It started like most good things do: unremarkably. A hello, a shared joke, a conversation that went on a little longer than it needed to.', note: 'Who knew that one hello would turn into all of this?' },
      { title: 'The Random Conversations', date: '[DATE]', image: photo(225, 1000, 750), description: 'Philosophy at midnight, gossip at noon, life plans over chai. No topic was too small, no tangent too ridiculous.', note: 'We still never finished that one debate.' },
      { title: 'The Funniest Moments', date: '[DATE]', image: photo(628, 1000, 750), description: 'The laughter that came out as a squeak. The story that got funnier every time it was retold. The look across the room that said everything.', note: 'You know exactly which moment I mean.' },
      { title: 'The Unexpected Adventures', date: '[DATE]', image: photo(1011, 1000, 750), description: 'The plan was simple. The plan did not survive. What happened instead was so much better.', note: 'Getting lost was the best part.' },
      { title: 'The Little Celebrations', date: '[DATE]', image: photo(660, 1000, 750), description: 'Birthdays, small wins, Fridays, surviving Mondays — every excuse to celebrate was a good excuse.', note: 'Cake counts as a food group.' },
      { title: 'The Unforgettable Memories', date: '[DATE]', image: photo(129, 1000, 750), description: 'Some days you only realise were special afterwards. These were the days we knew while they were happening.', note: '[PERSONAL_MESSAGE] — Thank you for all of it.' },
    ],
  },

  /* -------------------------------------------- 5. CHAPTER THREE — LETTERS */
  letters: {
    chapter: 'Chapter Three',
    label: 'Things We Never Said Enough',
    title: 'Some words deserve to be said.',
    intro: 'Five envelopes, sealed with care. Open them in any order — or save one for a rainy day.',
    // tone options: "champagne", "blush", "taupe", "burgundy", "ivory"
    items: [
      {
        label: 'A little thank you',
        tone: 'champagne',
        greeting: 'Dear {name},',
        body: [
          '[PERSONAL_MESSAGE] — Thank you for the patience you never ran out of, the help you never made us ask twice for, and the kindness you gave as if it cost nothing.',
          'You made the hard days lighter just by being in them.',
        ],
        signature: '{from}',
      },
      {
        label: 'Things we will miss',
        tone: 'blush',
        greeting: 'Hey {nickname},',
        body: [
          'Your laugh carrying across the room. Your terrible, wonderful puns. The way you remembered everyone’s little details.',
          'The everyday version of you is the one we will miss the most.',
        ],
        signature: 'Always, {from}',
      },
      {
        label: 'You made a difference',
        tone: 'taupe',
        greeting: 'To {name},',
        body: [
          'You may never know how many days you changed simply by showing up as yourself.',
          'Some of us are braver, kinder and a little bit sillier because of you. That is a legacy.',
        ],
        signature: 'With gratitude, {from}',
      },
      {
        label: 'Never stop being you',
        tone: 'burgundy',
        greeting: 'Dear {name},',
        body: [
          'Wherever you go next, please take all of yourself with you — the curiosity, the loud opinions, the soft heart.',
          'Do not shrink to fit anywhere. The right places will make room.',
        ],
        signature: 'Cheering forever, {from}',
      },
      {
        label: 'For your next chapter',
        tone: 'ivory',
        greeting: 'To the next chapter of {name},',
        body: [
          'May it be full of good mornings, kind people and the kind of courage that surprises you.',
          'And whenever you need it — turn back a few pages. We will be right here.',
        ],
        signature: 'Until we meet again, {from}',
      },
    ],
  },

  /* --------------------------------------- 6. CHAPTER FOUR — APPRECIATION */
  appreciation: {
    chapter: 'Chapter Four',
    label: 'A Little Something For You',
    title: 'A wall of small thank-yous.',
    intro: 'Hover or tap each card — every one of them is true.',
    cards: [
      { title: 'For your beautiful smile', message: 'The kind that walks into a room before you do and makes everyone a little lighter.' },
      { title: 'For the happiness you bring', message: 'You turned ordinary Tuesdays into days worth remembering.' },
      { title: 'For being unapologetically yourself', message: 'You showed us that the most magnetic thing anyone can be is real.' },
      { title: 'For the memories we created', message: 'Each one is saved, replayed, and treasured — even the embarrassing ones.' },
      { title: 'For all the little things', message: 'The texts that checked in. The snacks you shared. The way you always noticed.' },
      { title: 'For every honest word', message: 'You told the truth with kindness, and that is rarer than you think.' },
    ],
  },

  /* ------------------------------------------ 7. CHAPTER FIVE — MEMORY BOX */
  memoryBox: {
    chapter: 'Chapter Five',
    label: 'The Memory Box',
    title: 'A box of things too precious to lose.',
    intro: 'Untie the ribbon. Lift the lid. Everything inside is yours to keep.',
    openLabel: 'Untie the ribbon',
    randomButton: 'Open a Random Memory',
    // What floats out of the box. type: "photo" or "note"
    items: [
      { type: 'photo', src: photo(30, 600, 600), caption: 'the mug that started it all' },
      { type: 'note', text: 'Remember the day it rained and we stayed anyway?' },
      { type: 'photo', src: photo(835, 600, 600), caption: 'tea-time traditions' },
      { type: 'note', text: '[HIDDEN_MESSAGE] — You were the best part of so many days.' },
      { type: 'photo', src: photo(399, 600, 600), caption: 'that golden evening' },
      { type: 'note', text: 'P.S. You still owe us one last group photo.' },
    ],
    // "Open a Random Memory" picks from this list:
    randomMemories: [
      'That time we laughed so hard nobody could finish the sentence.',
      'The playlist that became the soundtrack of an entire season.',
      'The late-night conversation that fixed absolutely nothing and helped with everything.',
      'The inside joke that still makes no sense to anyone else.',
      'Running late, together, every single time.',
      'The tiny note you left that made someone’s whole week.',
      'Sharing food that was definitely meant for one person.',
      '[RANDOM_MEMORY] — add as many of your own memories here as you like!',
    ],
  },

  /* ------------------------------------------ 8. CHAPTER SIX — WISHES */
  wishes: {
    chapter: 'Chapter Six',
    label: 'Your Next Chapter',
    title: 'To all the beautiful things waiting for you...',
    intro: 'A few wishes, folded carefully and sent ahead of you.',
    image: photo(110, 1400, 1000), // [PHOTO_WISHES]
    imageAlt: 'A sunlit field at golden hour',
    list: [
      'May your next chapter be even more beautiful.',
      'May you find happiness in unexpected places.',
      'Keep dreaming, growing and becoming everything you wish to be.',
      'Never forget how special you are.',
    ],
    button: 'Send a Little Wish ✨',
    againButton: 'Send another wish',
    // A random one of these appears on the animated wish card:
    wishCards: [
      'May every new city feel like home a little sooner than expected.',
      'May your coffee be strong and your Mondays be gentle.',
      'May you always find people who see you the way we do.',
      'May your bravest dreams turn out to be your truest ones.',
      'May you laugh until your cheeks hurt, often.',
      '[WISH] — add your own wishes here.',
    ],
  },

  /* ------------------------------------------- 9. FINAL SURPRISE */
  finale: {
    before: 'And before you go...',
    reveal: 'Thank you for being a beautiful part of our story.',
    collage: [photo(399, 700, 875), photo(129, 700, 875), photo(777, 700, 875)], // [PHOTO_FINAL_01..03]
    giftLabel: 'One last thing — tap to open',
    message: [
      'Goodbyes are never easy, but knowing that beautiful memories exist makes them a little softer.',
      'Wherever life takes you, may you always find reasons to smile.',
      'This isn’t the end of our story.',
      'It’s simply a new chapter.',
      'Until we meet again. ♡',
    ],
    signature: '— {from}',
    replay: 'Read it again from the beginning',
  },

  /* ------------------------------------------- FOOTER */
  footer: {
    line: 'Made with love, memories and a little bit of nostalgia.',
    backToTop: 'Back to the first page',
    closingLine: 'You’ll be missed, Nidhi', // the very last line of the whole site
  },

  /* ------------------------------------------- MUSIC */
  music: {
    // A gentle, royalty-free piano loop generated for this site is included.
    // Replace with your own file, e.g. "/music/our-song.mp3".
    src: '/music/until-we-meet-again.mp3',
    title: 'Until We Meet Again',
    artist: 'Original piano loop',
    volume: 0.5, // 0 = silent, 1 = loudest
    autoStartOnOpen: true, // starts softly when the envelope is opened (never before a click)
  },
}

/* ---------------------------------------------------------------------------
 *  Helpers used by the components (you do not need to edit below this line)
 * ------------------------------------------------------------------------- */
export function fill(text = '') {
  return String(text)
    .replaceAll('{name}', siteConfig.recipient.name)
    .replaceAll('{nickname}', siteConfig.recipient.nickname)
    .replaceAll('{from}', siteConfig.from)
}

export default siteConfig
