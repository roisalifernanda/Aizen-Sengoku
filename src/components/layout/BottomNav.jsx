import { Link, useLocation } from 'react-router-dom'
import { Home, User, Briefcase, Mail, Download } from 'lucide-react'
import { useCvDownload } from '../../hooks/useCvDownload'
import Spinner from '../ui/Spinner'

export default function BottomNav({ onNotify }) {
  const location = useLocation()
  const { isDownloading, downloadCv } = useCvDownload(onNotify)

  const isItemActive = (path) => {
    if (path === '/') return location.pathname === '/'
    if (path === '/projects') return location.pathname.startsWith('/projects')
    return location.pathname === path
  }

  return (
    <nav
      className="md:hidden fixed bottom-4 left-4 right-4 z-40 max-w-md mx-auto"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      aria-label="Navigasi Bawah Ponsel"
    >
      <div className="bg-white border-2 border-[#111111] rounded-full px-3 py-2 shadow-[4px_4px_0_#111111] flex items-center justify-around">
        {/* 1. Home */}
        <Link
          to="/"
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-colors ${
            isItemActive('/')
              ? 'bg-[#C8F135] text-[#111111] font-bold'
              : 'text-[#5B6155] hover:text-[#111111]'
          }`}
          aria-label="Home"
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">Home</span>
        </Link>

        {/* 2. About */}
        <Link
          to="/about"
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-colors ${
            isItemActive('/about')
              ? 'bg-[#C8F135] text-[#111111] font-bold'
              : 'text-[#5B6155] hover:text-[#111111]'
          }`}
          aria-label="About"
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">About</span>
        </Link>

        {/* 3. Center Prominent Button - Download CV */}
        <button
          type="button"
          onClick={downloadCv}
          disabled={isDownloading}
          className="relative -top-3 bg-[#C8F135] text-[#111111] border-2 border-[#111111] w-12 h-12 rounded-full flex flex-col items-center justify-center shadow-[3px_3px_0_#111111] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_#111111] transition-all cursor-pointer"
          aria-label="Download CV"
        >
          {isDownloading ? (
            <Spinner size="sm" />
          ) : (
            <Download className="w-5 h-5 stroke-[2.5]" />
          )}
          <span className="text-[8px] font-extrabold uppercase mt-0.5">CV</span>
        </button>

        {/* 4. Projects */}
        <Link
          to="/projects"
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-colors ${
            isItemActive('/projects')
              ? 'bg-[#C8F135] text-[#111111] font-bold'
              : 'text-[#5B6155] hover:text-[#111111]'
          }`}
          aria-label="Projects"
        >
          <Briefcase className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">Projects</span>
        </Link>

        {/* 5. Contact */}
        <Link
          to="/contact"
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-colors ${
            isItemActive('/contact')
              ? 'bg-[#C8F135] text-[#111111] font-bold'
              : 'text-[#5B6155] hover:text-[#111111]'
          }`}
          aria-label="Contact"
        >
          <Mail className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">Contact</span>
        </Link>
      </div>
    </nav>
  )
}
