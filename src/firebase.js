// Firebase — used only for anonymous page analytics. No database, no auth.
// (Firebase web config values are public identifiers, safe to ship in the browser.)
const firebaseConfig = {
  apiKey: 'AIzaSyA6vXJAaDDbxvq-WFNu1PmzodXbUmvwE9A',
  authDomain: 'monal-d8048.firebaseapp.com',
  projectId: 'monal-d8048',
  storageBucket: 'monal-d8048.firebasestorage.app',
  messagingSenderId: '223418499728',
  appId: '1:223418499728:web:504c498de3469c0de0ce15',
  measurementId: 'G-66N8YW0GS5',
}

let analytics = null

/**
 * Starts Google Analytics only in the production build (so local testing does
 * not count as visits) and only in browsers that support it — ad-blockers or
 * private modes simply skip it without errors.
 */
export async function initAnalytics() {
  if (!import.meta.env.PROD || analytics) return analytics
  try {
    const [{ initializeApp }, { getAnalytics, isSupported }] = await Promise.all([
      import('firebase/app'),
      import('firebase/analytics'),
    ])
    if (await isSupported()) analytics = getAnalytics(initializeApp(firebaseConfig))
  } catch {
    analytics = null
  }
  return analytics
}

/** Optional: record a small moment, e.g. trackEvent('letter_opened'). */
export async function trackEvent(name, params) {
  const instance = await initAnalytics()
  if (!instance) return
  const { logEvent } = await import('firebase/analytics')
  logEvent(instance, name, params)
}
