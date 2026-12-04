export default function Card({
  children,
  className = '',
  hoverEffect = false,
  as: Component = 'div',
  ...props
}) {
  const baseClasses =
    'bg-white border-2 border-[#111111] rounded-[24px] p-6 shadow-[4px_4px_0_#111111] transition-all duration-200'
  const hoverClasses = hoverEffect
    ? 'hover:-translate-y-1 hover:translate-x-0 hover:shadow-[6px_6px_0_#111111]'
    : ''

  return (
    <Component className={`${baseClasses} ${hoverClasses} ${className}`} {...props}>
      {children}
    </Component>
  )
}
