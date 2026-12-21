import { Suspense, lazy, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { MusicProvider } from './hooks/useMusic'
import { initAnalytics } from './firebase'
import BouquetPage from './components/BouquetPage'
import MusicPlayer from './components/MusicPlayer'
import SparkleCursor from './components/SparkleCursor'

const QrCard = lazy(() => import('./components/QrCard'))
const isQrPage = typeof window !== 'undefined' && window.location.pathname.replace(/\/+$/, '') === '/qr'

export default function App() {
  useEffect(() => {
    initAnalytics()
  }, [])

  // /qr — printable QR card for whoever is giving the surprise
  if (isQrPage) {
    return (
      <Suspense fallback={null}>
        <div className="grain-overlay print:hidden" aria-hidden="true" />
        <QrCard />
      </Suspense>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <MusicProvider>
        <div className="grain-overlay" aria-hidden="true" />
        <SparkleCursor />
        <BouquetPage />
        <MusicPlayer />
      </MusicProvider>
    </MotionConfig>
  )
}
