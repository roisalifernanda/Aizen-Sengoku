import { useState, useEffect } from 'react'

export default function PageLoader() {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !sessionStorage.getItem('as_visited')
  })
  const [isFading, setIsFading] = useState(false)

  useEffect(() => {
    if (!isVisible) return

    // Run loader for ~1s then fade out
    const fadeTimer = setTimeout(() => {
      setIsFading(true)
    }, 1000)

    const hideTimer = setTimeout(() => {
      setIsVisible(false)
      sessionStorage.setItem('as_visited', 'true')
    }, 1300)

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(hideTimer)
    }
  }, [isVisible])

  if (!isVisible) return null

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#C8F135] transition-opacity duration-300 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Brand AS in black capsule */}
      <div className="bg-[#111111] text-[#C8F135] border-3 border-[#111111] px-8 py-4 rounded-full shadow-[6px_6px_0_#111111] mb-6 animate-bounce">
        <span className="font-extrabold text-3xl sm:text-4xl tracking-wider font-heading">
          AS
        </span>
      </div>

      <div className="text-center font-bold text-sm tracking-widest uppercase text-[#111111] mb-4">
        AizenSengoku
      </div>

      {/* Progress fill bar */}
      <div className="w-48 h-3.5 bg-white border-2 border-[#111111] rounded-full overflow-hidden shadow-[2px_2px_0_#111111]">
        <div className="h-full bg-[#111111] rounded-full transition-all duration-1000 ease-out w-full animate-[progress_1s_ease-out]"></div>
      </div>
    </div>
  )
}
