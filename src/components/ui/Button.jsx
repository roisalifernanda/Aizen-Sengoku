import { Link } from 'react-router-dom'
import Spinner from './Spinner'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  loading = false,
  loadingText = 'Memproses...',
  icon: Icon,
  iconPosition = 'left',
  className = '',
  target,
  rel,
  download,
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center font-bold border-2 border-[#111111] rounded-full transition-all duration-150 cursor-pointer select-none text-center'

  const sizeClasses = {
    sm: 'text-xs px-3.5 py-1.5 min-h-[38px] gap-1.5 shadow-[2px_2px_0_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#111111]',
    md: 'text-sm sm:text-base px-5 py-2.5 min-h-[44px] gap-2 shadow-[3px_3px_0_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#111111]',
    lg: 'text-base sm:text-lg px-7 py-3 min-h-[50px] gap-2.5 shadow-[4px_4px_0_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#111111]',
  }

  const variantClasses = {
    primary: 'bg-[#C8F135] text-[#111111]',
    secondary: 'bg-white text-[#111111]',
    dark: 'bg-[#111111] text-[#C8F135] border-[#111111]',
    outline: 'bg-transparent text-[#111111] hover:bg-[#F5F7EE]',
  }

  const disabledClasses =
    'opacity-60 !cursor-not-allowed !transform-none !shadow-[1px_1px_0_#111111]'

  const combinedClasses = `${baseClasses} ${sizeClasses[size] || sizeClasses.md} ${
    variantClasses[variant] || variantClasses.primary
  } ${disabled || loading ? disabledClasses : ''} ${className}`

  const content = (
    <>
      {loading ? (
        <>
          <Spinner size={size === 'sm' ? 'sm' : 'md'} />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />}
          {children}
          {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />}
        </>
      )}
    </>
  )

  if (to && !disabled && !loading) {
    return (
      <Link to={to} className={combinedClasses} {...props}>
        {content}
      </Link>
    )
  }

  if (href && !disabled && !loading) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        download={download}
        className={combinedClasses}
        {...props}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={combinedClasses}
      {...props}
    >
      {content}
    </button>
  )
}
