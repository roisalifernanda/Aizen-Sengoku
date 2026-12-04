import Pill from '../ui/Pill'

export default function FilterBar({
  activeFilter = 'all',
  onSelectFilter,
  className = '',
}) {
  const filters = [
    { id: 'all', label: 'Semua' },
    { id: 'fullstack', label: 'Fullstack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
  ]

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 ${className}`}
      role="group"
      aria-label="Penyaring Kategori Proyek"
    >
      {filters.map((f) => (
        <Pill
          key={f.id}
          active={activeFilter === f.id}
          onClick={() => onSelectFilter(f.id)}
        >
          {f.label}
        </Pill>
      ))}
    </div>
  )
}
