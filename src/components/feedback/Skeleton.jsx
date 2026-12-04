export default function Skeleton({
  variant = 'project-card',
  className = '',
}) {
  if (variant === 'project-card') {
    return (
      <div
        className={`bg-white border-2 border-[#111111] rounded-[24px] p-5 shadow-[4px_4px_0_#111111] animate-pulse ${className}`}
      >
        {/* Cover image placeholder */}
        <div className="w-full aspect-video bg-[#E5E9D8] rounded-2xl border-2 border-[#111111] mb-4"></div>
        
        {/* Badge & Type */}
        <div className="flex gap-2 mb-3">
          <div className="h-6 w-20 bg-[#E5E9D8] rounded-full border border-[#111111]"></div>
          <div className="h-6 w-16 bg-[#E5E9D8] rounded-full border border-[#111111]"></div>
        </div>

        {/* Title */}
        <div className="h-7 w-3/4 bg-[#E5E9D8] rounded-lg mb-2"></div>

        {/* Description line */}
        <div className="h-4 w-full bg-[#E5E9D8] rounded mb-1.5"></div>
        <div className="h-4 w-2/3 bg-[#E5E9D8] rounded mb-4"></div>

        {/* Footer button */}
        <div className="h-10 w-full bg-[#E5E9D8] rounded-full border-2 border-[#111111] mt-auto"></div>
      </div>
    )
  }

  // Simple box placeholder
  return (
    <div
      className={`bg-[#E5E9D8] rounded-xl animate-pulse ${className}`}
    ></div>
  )
}
