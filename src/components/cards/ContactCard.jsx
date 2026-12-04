import Card from '../ui/Card'
import Button from '../ui/Button'
import { profile } from '../../data/profile'
import { useCopy } from '../../hooks/useCopy'
import { Mail, Copy, Check, MapPin, MessageSquare } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'

export default function ContactCard({ onNotify }) {
  const { copied, copyToClipboard } = useCopy(onNotify)
  const { contacts, facts } = profile

  return (
    <Card className="p-6 sm:p-8 space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b-2 border-[#111111]/10">
        <div className="w-12 h-12 rounded-2xl bg-[#C8F135] border-2 border-[#111111] flex items-center justify-center text-[#111111] shadow-[2px_2px_0_#111111]">
          <Mail className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-extrabold text-xl text-[#111111]">Informasi Kontak</h3>
          <p className="text-xs text-[#5B6155]">Jalur cepat menghubungi saya</p>
        </div>
      </div>

      {/* Email with Copy Action */}
      <div className="bg-[#F5F7EE] border-2 border-[#111111] rounded-2xl p-4 shadow-[2px_2px_0_#111111]">
        <span className="text-xs font-bold text-[#5B6155] uppercase tracking-wider block mb-1">
          Alamat Email
        </span>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="font-bold text-sm sm:text-base text-[#111111] select-all break-all">
            {contacts.email}
          </span>
          <Button
            size="sm"
            variant="secondary"
            icon={copied ? Check : Copy}
            onClick={() => copyToClipboard(contacts.email, 'Alamat Email')}
            className="shrink-0"
          >
            {copied ? 'Tersalin' : 'Salin'}
          </Button>
        </div>
      </div>

      {/* Location & Availability */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex items-center gap-3 p-3 bg-white border-2 border-[#111111] rounded-xl shadow-[2px_2px_0_#111111]">
          <MapPin className="w-5 h-5 text-[#111111] shrink-0" />
          <div>
            <span className="text-[11px] font-semibold text-[#5B6155] block">Lokasi</span>
            <span className="text-xs sm:text-sm font-bold text-[#111111]">{facts.location}</span>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 bg-white border-2 border-[#111111] rounded-xl shadow-[2px_2px_0_#111111]">
          <div className="w-3 h-3 rounded-full bg-[#22C55E] shrink-0 animate-pulse"></div>
          <div>
            <span className="text-[11px] font-semibold text-[#5B6155] block">Ketersediaan</span>
            <span className="text-xs sm:text-sm font-bold text-[#111111]">{facts.availability}</span>
          </div>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="pt-2">
        <span className="text-xs font-bold text-[#5B6155] uppercase tracking-wider block mb-3">
          Tautan Profil Lainnya
        </span>
        <div className="flex flex-wrap gap-2.5">
          {contacts.github && (
            <Button
              href={contacts.github}
              target="_blank"
              variant="secondary"
              size="sm"
              icon={FaGithub}
            >
              GitHub
            </Button>
          )}
          {contacts.linkedin && (
            <Button
              href={contacts.linkedin}
              target="_blank"
              variant="secondary"
              size="sm"
              icon={FaLinkedin}
            >
              LinkedIn
            </Button>
          )}
          {contacts.whatsapp && (
            <Button
              href={contacts.whatsapp}
              target="_blank"
              variant="secondary"
              size="sm"
              icon={MessageSquare}
            >
              WhatsApp
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
