export default function PulseDot({
  text = 'Terbuka untuk kerja',
  showText = true,
  className = '',
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0_#111111] ${className}`}
    >
      <span className="relative flex h-3 w-3 items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22C55E]"></span>
      </span>
      {showText && (
        <span className="text-xs sm:text-sm font-bold text-[#111111] tracking-wide select-none">
          {text}
        </span>
      )}
    </span>
  )
}
