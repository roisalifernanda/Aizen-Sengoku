import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react'

export default function Gallery({ images = [], alt = 'Gambar Proyek' }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  const handleNext = useCallback(
    (e) => {
      e?.stopPropagation()
      setCurrentIndex((prev) => (prev + 1) % images.length)
    },
    [images.length],
  )

  const handlePrev = useCallback(
    (e) => {
      e?.stopPropagation()
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
    },
    [images.length],
  )

  // Esc key listener for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return
      if (e.key === 'Escape') setIsOpen(false)
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }

    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = 'auto'
    }

    return () => {
      document.body.style.overflow = 'auto'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, handleNext, handlePrev])

  if (!images.length) return null

  return (
    <div className="w-full">
      {/* Main Image Display */}
      <div className="relative group bg-white border-2 border-[#111111] rounded-[24px] overflow-hidden shadow-[4px_4px_0_#111111] aspect-video flex items-center justify-center">
        <img
          src={images[currentIndex]}
          alt={`${alt} - Gambar ${currentIndex + 1}`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02] cursor-pointer"
          onClick={() => setIsOpen(true)}
        />

        {/* Zoom Overlay Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Perbesar gambar"
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm border-2 border-[#111111] p-2.5 rounded-full shadow-[2px_2px_0_#111111] opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer hover:bg-[#C8F135]"
        >
          <Maximize2 className="w-4 h-4 text-[#111111]" />
        </button>

        {/* Carousel Prev/Next Buttons (only if > 1 image) */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Gambar sebelumnya"
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm border-2 border-[#111111] p-2 rounded-full shadow-[2px_2px_0_#111111] hover:bg-[#C8F135] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 text-[#111111]" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Gambar berikutnya"
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm border-2 border-[#111111] p-2 rounded-full shadow-[2px_2px_0_#111111] hover:bg-[#C8F135] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 text-[#111111]" />
            </button>
          </>
        )}

        {/* Counter Pill */}
        {images.length > 1 && (
          <div className="absolute bottom-3 right-4 bg-[#111111] text-[#C8F135] text-xs font-bold px-3 py-1 rounded-full border border-[#111111]">
            {currentIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails row (if > 1 image) */}
      {images.length > 1 && (
        <div className="flex items-center gap-3 mt-4 overflow-x-auto pb-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Pilih gambar ${idx + 1}`}
              className={`relative shrink-0 w-20 h-14 rounded-xl border-2 overflow-hidden transition-all cursor-pointer ${
                currentIndex === idx
                  ? 'border-[#111111] ring-2 ring-[#C8F135] shadow-[2px_2px_0_#111111]'
                  : 'border-[#111111]/40 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#111111]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau Gambar Diperbesar"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Tutup pratinjau gambar"
            className="absolute top-5 right-5 bg-white text-[#111111] border-2 border-[#111111] p-2.5 rounded-full shadow-[3px_3px_0_#111111] hover:bg-[#C8F135] transition-colors cursor-pointer z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Lightbox Content Container */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[currentIndex]}
              alt={`${alt} - Gambar Diperbesar`}
              className="max-w-full max-h-[80vh] object-contain rounded-2xl border-3 border-[#111111] shadow-[6px_6px_0_#111111] bg-white"
            />

            {/* Lightbox Controls */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Gambar sebelumnya"
                  className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 bg-white text-[#111111] border-2 border-[#111111] p-2.5 rounded-full shadow-[2px_2px_0_#111111] hover:bg-[#C8F135] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Gambar berikutnya"
                  className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 bg-white text-[#111111] border-2 border-[#111111] p-2.5 rounded-full shadow-[2px_2px_0_#111111] hover:bg-[#C8F135] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
