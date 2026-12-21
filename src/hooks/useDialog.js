import { useEffect, useRef } from 'react'

let locks = 0

/**
 * Accessibility + comfort for any overlay:
 *  - locks page scrolling (without layout shift from the scrollbar)
 *  - closes on Escape
 *  - moves focus inside, keeps Tab inside, and restores focus afterwards
 */
export function useDialog(open, onClose, { onKey } = {}) {
  const ref = useRef(null)
  const closeRef = useRef(onClose)
  const keyRef = useRef(onKey)
  closeRef.current = onClose
  keyRef.current = onKey

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    const body = document.body

    if (locks === 0) {
      const scrollbar = window.innerWidth - document.documentElement.clientWidth
      body.style.overflow = 'hidden'
      if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    }
    locks += 1

    const focusFirst = () => {
      const node = ref.current
      if (!node) return
      const target = node.querySelector('[data-autofocus]') || node.querySelector(FOCUSABLE) || node
      target.focus({ preventScroll: true })
    }
    const raf = requestAnimationFrame(focusFirst)

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        closeRef.current?.()
        return
      }
      keyRef.current?.(event)
      if (event.key === 'Tab' && ref.current) {
        const items = [...ref.current.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null)
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', handleKey)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', handleKey)
      locks -= 1
      if (locks === 0) {
        body.style.overflow = ''
        body.style.paddingRight = ''
      }
      if (previous && typeof previous.focus === 'function') previous.focus({ preventScroll: true })
    }
  }, [open])

  return ref
}

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
