export default function Pill({
  children,
  active = false,
  onClick,
  className = '',
  icon: Icon,
  type = 'button',
}) {
  const activeClasses =
    'bg-[#C8F135] text-[#111111] font-bold shadow-[2px_2px_0_#111111] translate-x-[1px] translate-y-[1px]'
  const inactiveClasses =
    'bg-white text-[#111111] font-medium shadow-[2px_2px_0_#111111] hover:bg-[#F5F7EE] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#111111]'

  if (onClick) {
    return (
      <button
        type={type}
        onClick={onClick}
        className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs sm:text-sm rounded-full border-2 border-[#111111] cursor-pointer transition-all duration-150 select-none ${
          active ? activeClasses : inactiveClasses
        } ${className}`}
      >
        {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
        {children}
      </button>
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3.5 py-1 text-xs sm:text-sm rounded-full border-2 border-[#111111] font-semibold ${
        active ? activeClasses : 'bg-white text-[#111111] shadow-[2px_2px_0_#111111]'
      } ${className}`}
    >
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      {children}
    </span>
  )
}
