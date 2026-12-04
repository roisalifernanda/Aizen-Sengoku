export default function Spinner({ size = "md", className = "" }) {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-5 h-5 border-2",
    lg: "w-7 h-7 border-3",
  }

  const selectedSize = sizeClasses[size] || sizeClasses.md

  return (
    <div
      className={`inline-block rounded-full border-solid border-[#111111] border-t-[#C8F135] animate-spin-custom ${selectedSize} ${className}`}
      role="status"
      aria-label="Memuat..."
    >
      <span className="sr-only">Memuat...</span>
    </div>
  )
}
