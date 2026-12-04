import { Link, useLocation } from 'react-router-dom'
import { navigation } from '../../data/navigation'
import { profile } from '../../data/profile'
import Button from '../ui/Button'
import { useCvDownload } from '../../hooks/useCvDownload'
import { Download } from 'lucide-react'

export default function Navbar({ onNotify }) {
  const location = useLocation()
  const { isDownloading, downloadCv } = useCvDownload(onNotify)

  const isItemActive = (path) => {
    if (path === '/') return location.pathname === '/'
    if (path === '/projects') return location.pathname.startsWith('/projects')
    return location.pathname === path
  }

  return (
    <header className="hidden md:block sticky top-0 z-40 bg-[#F5F7EE]/95 backdrop-blur-md border-b-2 border-[#111111]">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand AS Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus-visible:outline-none"
          aria-label="Kembali ke Beranda"
        >
          <div className="bg-[#111111] text-[#C8F135] px-3.5 py-1.5 rounded-full border-2 border-[#111111] shadow-[2px_2px_0_#111111] group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] group-hover:shadow-[3px_3px_0_#111111] transition-all">
            <span className="font-extrabold text-lg tracking-wider font-heading">
              AS
            </span>
          </div>
          <span className="font-extrabold text-xl tracking-tight text-[#111111]">
            {profile.brand}
          </span>
        </Link>

        {/* Center Nav Links */}
        <nav className="flex items-center gap-1 bg-white border-2 border-[#111111] px-3 py-1.5 rounded-full shadow-[3px_3px_0_#111111]">
          {navigation.map((item) => {
            const active = isItemActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-1.5 rounded-full text-sm font-bold transition-all duration-150 ${
                  active
                    ? 'bg-[#C8F135] text-[#111111] shadow-[2px_2px_0_#111111]'
                    : 'text-[#5B6155] hover:text-[#111111] hover:bg-[#F5F7EE]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Right CTA - Download CV */}
        <div>
          <Button
            variant="primary"
            size="sm"
            icon={Download}
            onClick={downloadCv}
            loading={isDownloading}
            loadingText="Memproses..."
          >
            Download CV
          </Button>
        </div>
      </div>
    </header>
  )
}
