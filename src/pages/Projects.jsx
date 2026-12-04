import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from '../components/cards/ProjectCard'
import FilterBar from '../components/shared/FilterBar'
import SectionTitle from '../components/ui/SectionTitle'
import Button from '../components/ui/Button'
import Reveal from '../components/shared/Reveal'
import Seo from '../components/shared/Seo'
import { FolderX } from 'lucide-react'

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const filteredProjects = projects.filter((item) => {
    if (filter === 'all') return true
    return item.type === filter
  })

  return (
    <>
      <Seo
        title="Daftar Proyek"
        description="Eksplorasi portfolio proyek web fullstack, frontend, dan backend yang telah saya kembangkan."
      />

      <div className="pt-8 sm:pt-14 pb-20 sm:pb-28">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <SectionTitle
              eyebrow="Koleksi Karya"
              title="Proyek Saya"
              highlight="Saya"
              subtitle={`Menampilkan ${filteredProjects.length} dari total ${projects.length} proyek yang telah diselesaikan dengan standar kode modern.`}
            />
          </Reveal>

          {/* Filter Bar */}
          <Reveal delay={0.1}>
            <div className="mb-12">
              <FilterBar activeFilter={filter} onSelectFilter={setFilter} />
            </div>
          </Reveal>

          {/* Projects Grid or Empty State */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((proj, idx) => (
                <Reveal key={proj.slug} delay={idx * 0.08}>
                  <ProjectCard project={proj} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="card-capsule p-10 sm:p-14 text-center max-w-lg mx-auto bg-white">
                <div className="w-16 h-16 rounded-full bg-[#F5F7EE] border-2 border-[#111111] flex items-center justify-center mx-auto mb-4 text-[#5B6155]">
                  <FolderX className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-extrabold text-[#111111] mb-2">
                  Tidak Ada Proyek Ditemukan
                </h3>
                <p className="text-sm text-[#5B6155] mb-6">
                  Belum ada proyek untuk kategori yang Anda pilih saat ini.
                </p>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setFilter('all')}
                >
                  Tampilkan Semua Proyek
                </Button>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </>
  )
}
