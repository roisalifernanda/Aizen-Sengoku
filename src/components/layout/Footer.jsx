import { Link } from 'react-router-dom'
import { navigation } from '../../data/navigation'
import { profile } from '../../data/profile'
import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white border-t-2 border-[#111111] pt-12 pb-24 md:pb-12 mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b-2 border-[#111111]/10">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-[#111111] text-[#C8F135] px-3 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0_#111111]">
              <span className="font-extrabold text-base tracking-wider font-heading">
                AS
              </span>
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-[#111111] block">
                {profile.brand}
              </span>
              <span className="text-xs text-[#5B6155] font-medium">
                {profile.role}
              </span>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm font-bold text-[#5B6155] hover:text-[#111111] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {profile.contacts.github && (
              <a
                href={profile.contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full border-2 border-[#111111] bg-[#F5F7EE] flex items-center justify-center text-[#111111] shadow-[2px_2px_0_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#111111] transition-all"
              >
                <FaGithub className="w-5 h-5" />
              </a>
            )}
            {profile.contacts.linkedin && (
              <a
                href={profile.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border-2 border-[#111111] bg-[#F5F7EE] flex items-center justify-center text-[#111111] shadow-[2px_2px_0_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#111111] transition-all"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
            )}
            {profile.contacts.email && (
              <a
                href={`mailto:${profile.contacts.email}`}
                aria-label="Email"
                className="w-10 h-10 rounded-full border-2 border-[#111111] bg-[#F5F7EE] flex items-center justify-center text-[#111111] shadow-[2px_2px_0_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#111111] transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 text-center text-xs text-[#5B6155] font-medium">
          © {currentYear} {profile.brand}. Seluruh hak cipta dilindungi. Dibuat dengan cinta & kode bersih.
        </div>
      </div>
    </footer>
  )
}
