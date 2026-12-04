import Button from '../components/ui/Button'
import Doodle from '../components/shared/Doodle'
import Seo from '../components/shared/Seo'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Seo
        title="404 - Halaman Tidak Ditemukan"
        description="Maaf, halaman yang Anda cari tidak dapat ditemukan."
      />

      <div className="min-h-[70vh] flex items-center justify-center px-6 py-16">
        <div className="card-capsule p-8 sm:p-14 text-center max-w-lg w-full bg-white relative overflow-hidden">
          {/* Decorative Doodles */}
          <div className="absolute top-4 left-6">
            <Doodle name="brackets" size="sm" />
          </div>
          <div className="absolute bottom-4 right-6">
            <Doodle name="star" size="sm" />
          </div>

          <div className="inline-block bg-[#C8F135] text-[#111111] font-extrabold text-5xl sm:text-6xl px-6 py-2 rounded-2xl border-3 border-[#111111] shadow-[4px_4px_0_#111111] mb-6 rotate-[-2deg]">
            404
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mb-3">
            Halaman Tidak Ditemukan
          </h1>

          <p className="text-sm sm:text-base text-[#5B6155] leading-relaxed mb-8">
            Tautan yang Anda tuju mungkin salah ketik, sudah dipindahkan, atau tidak lagi tersedia.
          </p>

          <Button
            to="/"
            variant="primary"
            size="md"
            icon={Home}
          >
            Kembali ke Beranda
          </Button>
        </div>
      </div>
    </>
  )
}
