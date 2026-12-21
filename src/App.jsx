import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { siteConfig } from './data/siteConfig'
import { MusicProvider } from './hooks/useMusic'
import { initAnalytics } from './firebase'
import IntroScreen from './components/IntroScreen'
import HeroSection from './components/HeroSection'
import { Interlude } from './components/ChapterSection'
import MemoryGallery from './components/MemoryGallery'
import MemoryTimeline from './components/MemoryTimeline'
import LetterCollection from './components/LetterCollection'
import AppreciationWall from './components/AppreciationWall'
import MemoryBox from './components/MemoryBox'
import WishSection from './components/WishSection'
import FinalSurprise from './components/FinalSurprise'
import Footer from './components/Footer'
import MusicPlayer from './components/MusicPlayer'
import ScrollProgress from './components/ScrollProgress'
import FloatingPetals from './components/FloatingPetals'
import SparkleCursor from './components/SparkleCursor'

const QrCard = lazy(() => import('./components/QrCard'))
const isQrPage = typeof window !== 'undefined' && window.location.pathname.replace(/\/+$/, '') === '/qr'

export default function App() {
  if (isQrPage) {
    return (
      <Suspense fallback={null}>
        <div className="grain-overlay print:hidden" aria-hidden="true" />
        <QrCard />
      </Suspense>
    )
  }
  return <Experience />
}

function Experience() {
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    initAnalytics()
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [entered])

  return (
    <MotionConfig reducedMotion="user">
      <MusicProvider>
        <div className="grain-overlay" aria-hidden="true" />
        <SparkleCursor />

        <AnimatePresence mode="wait">
          {!entered ? (
            <IntroScreen key="intro" onEnter={() => setEntered(true)} />
          ) : (
            <motion.div
              key="site"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ScrollProgress />
              <FloatingPetals />
              <main>
                <HeroSection />
                <MemoryGallery />
                <Interlude text={siteConfig.site.alternateMessages[0]} tone="ivory" />
                <MemoryTimeline />
                <LetterCollection />
                <Interlude text={siteConfig.site.alternateMessages[1]} tone="ivory" />
                <AppreciationWall />
                <MemoryBox />
                <WishSection />
                <FinalSurprise onReplay={() => setEntered(false)} />
              </main>
              <Footer />
              <MusicPlayer />
            </motion.div>
          )}
        </AnimatePresence>
      </MusicProvider>
    </MotionConfig>
  )
}
