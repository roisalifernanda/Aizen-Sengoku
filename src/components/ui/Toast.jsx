import { useEffect } from 'react'
import { CheckCircle2, AlertCircle, X } from 'lucide-react'

export default function Toast({
  message,
  type = 'success',
  isOpen,
  onClose,
  duration = 3000,
}) {
  useEffect(() => {
    if (isOpen && duration > 0) {
      const timer = setTimeout(() => {
        onClose?.()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [isOpen, duration, onClose])

  if (!isOpen || !message) return null

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-3 bg-white border-2 border-[#111111] px-4 py-3 rounded-2xl shadow-[4px_4px_0_#111111] max-w-sm animate-in fade-in slide-in-from-bottom-4 duration-200"
    >
      <div className="shrink-0">
        {type === 'success' ? (
          <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
        ) : (
          <AlertCircle className="w-5 h-5 text-[#DC2626]" />
        )}
      </div>
      <p className="text-xs sm:text-sm font-semibold text-[#111111] flex-1">
        {message}
      </p>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup notifikasi"
          className="text-[#5B6155] hover:text-[#111111] p-1 rounded-md transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
