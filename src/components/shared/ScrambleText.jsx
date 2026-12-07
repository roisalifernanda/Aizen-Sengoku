import { useEffect, useState } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

export default function ScrambleText({ text = '', duration = 900 }) {
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    if (!text) return

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) return

    const stepMs = 30
    const totalSteps = Math.max(1, Math.round(duration / stepMs))
    const startDelay = typeof window !== 'undefined' && !sessionStorage.getItem('as_visited') ? 1100 : 0
    let step = 0
    let interval

    const startTimer = setTimeout(() => {
      interval = setInterval(() => {
        step += 1
        const lockedCount = Math.floor((step / totalSteps) * text.length)

        const next = text
          .split('')
          .map((char, idx) => {
            if (char === ' ' || idx < lockedCount) return char
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')

        setDisplay(next)

        if (step >= totalSteps) {
          clearInterval(interval)
        }
      }, stepMs)
    }, startDelay)

    return () => {
      clearTimeout(startTimer)
      if (interval) clearInterval(interval)
    }
  }, [text, duration])

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{display}</span>
    </span>
  )
}
