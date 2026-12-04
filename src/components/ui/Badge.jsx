export default function Badge({
  children,
  variant = 'white',
  size = 'sm',
  className = '',
  icon: Icon,
}) {
  const sizeClasses = {
    xs: 'text-[11px] px-2 py-0.5',
    sm: 'text-xs sm:text-sm px-3 py-1',
    md: 'text-sm sm:text-base px-3.5 py-1.5',
  }

  const variantClasses = {
    lime: 'bg-[#C8F135] text-[#111111] border-[#111111]',
    white: 'bg-white text-[#111111] border-[#111111]',
    dark: 'bg-[#111111] text-[#C8F135] border-[#111111]',
    muted: 'bg-[#F5F7EE] text-[#5B6155] border-[#111111]',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-full border border-[#111111] ${
        sizeClasses[size] || sizeClasses.sm
      } ${variantClasses[variant] || variantClasses.white} ${className}`}
    >
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      {children}
    </span>
  )
}
