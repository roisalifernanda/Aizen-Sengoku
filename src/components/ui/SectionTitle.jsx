export default function SectionTitle({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }

  // Format title with highlight if highlight string is given
  const renderTitle = () => {
    if (!highlight || typeof title !== 'string') {
      return title
    }

    const parts = title.split(new RegExp(`(${highlight})`, 'gi'))
    return parts.map((part, index) => {
      if (part.toLowerCase() === highlight.toLowerCase()) {
        return (
          <span
            key={index}
            className="relative inline-block bg-[#C8F135] text-[#111111] px-2.5 py-0.5 rounded-xl border-2 border-[#111111] shadow-[3px_3px_0_#111111] mx-1 rotate-[-1deg]"
          >
            {part}
          </span>
        )
      }
      return part
    })
  }

  return (
    <div className={`flex flex-col mb-10 sm:mb-14 ${alignClasses[align] || alignClasses.center} ${className}`}>
      {eyebrow && (
        <span className="inline-block bg-white text-[#111111] font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0_#111111] mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.15] text-[#111111]">
        {renderTitle()}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base md:text-lg text-[#5B6155] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
