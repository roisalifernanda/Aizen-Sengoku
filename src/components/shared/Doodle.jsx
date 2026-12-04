export default function Doodle({
  name = 'star',
  size = 'md',
  className = '',
  wobble = true,
  style = {},
}) {
  const doodlePaths = {
    code: '/assets/doodles/code.svg',
    cursor: '/assets/doodles/cursor.svg',
    star: '/assets/doodles/star.svg',
    arrow: '/assets/doodles/arrow.svg',
    brackets: '/assets/doodles/brackets.svg',
    heart: '/assets/doodles/heart.svg',
  }

  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  }

  const src = doodlePaths[name] || doodlePaths.star

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      style={style}
      className={`pointer-events-none select-none ${sizeClasses[size] || sizeClasses.md} ${
        wobble ? 'animate-doodle' : ''
      } ${className}`}
    />
  )
}
