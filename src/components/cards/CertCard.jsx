import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { Award, Eye } from 'lucide-react'

export default function CertCard({ name, issuer, year, image, link }) {
  const certificateFile = image || link

  return (
    <Card hoverEffect className="p-5 flex flex-col justify-between h-full group">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="w-10 h-10 rounded-xl bg-[#C8F135] border-2 border-[#111111] flex items-center justify-center text-[#111111] shadow-[2px_2px_0_#111111]">
            <Award className="w-5 h-5" />
          </div>
          <Badge variant="muted" size="xs">
            {year}
          </Badge>
        </div>

        {/* Thumbnail Preview (jika gambar tersedia) */}
        {image && (
          <a
            href={image}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative aspect-[4/3] rounded-xl overflow-hidden border-2 border-[#111111] mb-3 bg-[#F5F7EE] group/thumb"
            aria-label={`Buka gambar ${name} di tab baru`}
          >
            <img
              src={image}
              alt={`Sertifikat ${name}`}
              loading="lazy"
              className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-200"
            />
            <div className="absolute inset-0 bg-[#111111]/20 opacity-0 group-hover/thumb:opacity-100 flex items-center justify-center transition-opacity">
              <span className="bg-white text-[#111111] border border-[#111111] text-xs font-bold px-2.5 py-1 rounded-full shadow-[2px_2px_0_#111111] flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                Buka
              </span>
            </div>
          </a>
        )}

        <h3 className="font-bold text-base sm:text-lg text-[#111111] mb-1 leading-snug">
          {name}
        </h3>
        <p className="text-xs sm:text-sm text-[#5B6155] font-medium">
          {issuer}
        </p>
      </div>

      {certificateFile && (
        <div className="pt-4">
          <Button
            href={certificateFile}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="sm"
            icon={Eye}
            iconPosition="right"
            className="w-full justify-between"
          >
            Lihat Sertifikat
          </Button>
        </div>
      )}
    </Card>
  )
}
