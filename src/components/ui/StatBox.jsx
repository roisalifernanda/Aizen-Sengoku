import { useState, useEffect, useRef } from 'react'
import { motion, useInView, animate } from 'framer-motion'

export default function StatBox({
  value,
  label,
  delay = 0,
  icon: Icon,
  className = '',
}) {
  const ref = useRef(null)
  // Trigger when card enters viewport
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  // Parse prefix, number, and suffix (e.g. "[1+]" -> prefix: "[", num: 1, suffix: "+]")
  const strVal = String(value ?? '')
  const match = strVal.match(/^([^\d]*)(\d+)(.*)$/)

  const prefix = match ? match[1] : ''
  const targetNumber = match ? parseInt(match[2], 10) : null
  const suffix = match ? match[3] : ''

  // Initialize with targetNumber if reduced-motion preferred, otherwise 0
  const [displayNumber, setDisplayNumber] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return targetNumber
    }
    return targetNumber !== null ? 0 : null
  })

  useEffect(() => {
    if (!isInView || targetNumber === null) return

    // If user prefers reduced motion, skip animation
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    // Delay start to synchronize with the staggered card entrance
    const timer = setTimeout(() => {
      const controls = animate(0, targetNumber, {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1], // Smooth exponential ease-out
        onUpdate(latest) {
          setDisplayNumber(Math.round(latest))
        },
      })

      return () => controls.stop()
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [isInView, targetNumber, delay])

  const renderedValue =
    targetNumber !== null
      ? `${prefix}${displayNumber}${suffix}`
      : value

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.96 }}
      transition={{
        duration: 0.55,
        delay: delay,
        type: 'spring',
        stiffness: 85,
        damping: 14,
      }}
      className={`bg-white border-2 border-[#111111] rounded-2xl sm:rounded-3xl p-5 sm:p-7 text-center shadow-[4px_4px_0_#111111] hover:-translate-y-1 hover:shadow-[6px_6px_0_#111111] transition-all duration-200 group flex flex-col items-center justify-center ${className}`}
    >
      {Icon && (
        <div className="w-11 h-11 mb-3 rounded-2xl bg-[#F5F7EE] border-2 border-[#111111] flex items-center justify-center text-[#111111] shadow-[2px_2px_0_#111111] group-hover:bg-[#C8F135] transition-colors">
          <Icon className="w-5 h-5 stroke-[2.2]" />
        </div>
      )}

      <div className="font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#111111] tracking-tight mb-1 font-heading">
        <span className="relative inline-block">
          {renderedValue}
          <span className="absolute -bottom-1 left-0 right-0 h-2.5 bg-[#C8F135] -z-10 rounded-full opacity-80 group-hover:opacity-100 transition-opacity"></span>
        </span>
      </div>

      <p className="text-xs sm:text-sm font-bold text-[#5B6155] uppercase tracking-wide mt-2">
        {label}
      </p>
    </motion.div>
  )
}
