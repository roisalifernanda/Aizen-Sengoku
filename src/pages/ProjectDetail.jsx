import { useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import NotFound from './NotFound'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Card from '../components/ui/Card'
import Gallery from '../components/shared/Gallery'
import ProjectCard from '../components/cards/ProjectCard'
import Reveal from '../components/shared/Reveal'
import Seo from '../components/shared/Seo'
import { ArrowLeft, ExternalLink, CheckCircle2, AlertTriangle, Layers, Calendar, UserCheck } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return <NotFound />
  }

  const {
    name,
    type,
    summary,
    role,
    period,
    gallery,
    cover,
    background,
    features,
    stack,
    challenges,
    links,
  } = project

  const imageList = gallery && gallery.length > 0 ? gallery : [cover]

  // Other projects (2 cards, excluding current)
  const otherProjects = projects.filter((p) => p.slug !== slug).slice(0, 2)

  const typeLabels = {
    fullstack: 'Fullstack Project',
    frontend: 'Frontend Project',
    backend: 'Backend Project',
  }

  return (
    <>
      <Seo
        title={name}
        description={summary}
        image={cover}
      />

      <div className="pt-6 sm:pt-10 pb-20 sm:pb-28">
        <div className="max-w-5xl mx-auto px-6">
          {/* 1. HEADER & BACK BUTTON */}
          <Reveal>
            <div className="mb-6">
              <Button
                to="/projects"
                variant="secondary"
                size="sm"
                icon={ArrowLeft}
                className="mb-6"
              >
                Kembali ke Daftar Proyek
              </Button>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="lime" size="sm">
                  {typeLabels[type] || type}
                </Badge>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight mb-4">
                {name}
              </h1>

              <p className="text-base sm:text-lg text-[#5B6155] leading-relaxed mb-6">
                {summary}
              </p>

              {/* Meta information row (Peran & Periode) */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 py-4 border-y-2 border-[#111111]/10 text-xs sm:text-sm font-semibold text-[#111111]">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-[#5B6155]" />
                  <span>Peran:</span>
                  <span className="font-bold">{role}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#5B6155]" />
                  <span>Periode:</span>
                  <span className="font-bold">{period}</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 2. GAMBAR UTAMA / GALERI LIGHTBOX */}
          <div className="my-8 sm:my-12">
            <Reveal delay={0.1}>
              <Gallery images={imageList} alt={name} />
            </Reveal>
          </div>

          {/* 7. LINK AKSI (LIVE DEMO & SOURCE CODE) */}
          {(links?.demo || links?.source) && (
            <Reveal delay={0.15}>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-12">
                {links.demo && (
                  <Button
                    href={links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                    icon={ExternalLink}
                    iconPosition="right"
                  >
                    Buka Live Demo
                  </Button>
                )}
                {links.source && (
                  <Button
                    href={links.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="md"
                    icon={FaGithub}
                  >
                    Source Code (GitHub)
                  </Button>
                )}
              </div>
            </Reveal>
          )}

          {/* 3 & 4. LATAR BELAKANG & FITUR */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Latar Belakang */}
            <Reveal delay={0.2}>
              <Card className="p-6 sm:p-8 h-full">
                <h2 className="text-xl font-extrabold text-[#111111] mb-3 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#C8F135] border border-[#111111]"></span>
                  Latar Belakang
                </h2>
                <p className="text-sm sm:text-base text-[#111111] leading-relaxed">
                  {background}
                </p>
              </Card>
            </Reveal>

            {/* Solusi & Fitur Utama */}
            <Reveal delay={0.25}>
              <Card className="p-6 sm:p-8 h-full">
                <h2 className="text-xl font-extrabold text-[#111111] mb-3 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#C8F135] border border-[#111111]"></span>
                  Solusi & Fitur Utama
                </h2>
                <ul className="space-y-2.5">
                  {features?.map((fitur, fIdx) => (
                    <li key={fIdx} className="text-sm sm:text-base text-[#111111] flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                      <span className="leading-relaxed">{fitur}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>

          {/* 5. TECH STACK LABELS */}
          <div className="mb-12">
            <Reveal delay={0.3}>
              <Card className="p-6 sm:p-8">
                <h2 className="text-xl font-extrabold text-[#111111] mb-5 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#111111]" />
                  Tech Stack yang Digunakan
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {stack?.frontend?.length > 0 && (
                    <div>
                      <span className="text-xs font-bold text-[#5B6155] uppercase tracking-wider block mb-2">
                        Frontend
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {stack.frontend.map((t, idx) => (
                          <Badge key={idx} variant="lime" size="xs">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {stack?.backend?.length > 0 && (
                    <div>
                      <span className="text-xs font-bold text-[#5B6155] uppercase tracking-wider block mb-2">
                        Backend
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {stack.backend.map((t, idx) => (
                          <Badge key={idx} variant="white" size="xs">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {stack?.database?.length > 0 && (
                    <div>
                      <span className="text-xs font-bold text-[#5B6155] uppercase tracking-wider block mb-2">
                        Database & Cache
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {stack.database.map((t, idx) => (
                          <Badge key={idx} variant="muted" size="xs">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </Reveal>
          </div>

          {/* 6. TANTANGAN DAN HASIL */}
          {challenges && challenges.length > 0 && (
            <div className="mb-16">
              <Reveal delay={0.35}>
                <div className="mb-6">
                  <h2 className="text-2xl font-extrabold text-[#111111] tracking-tight">
                    Tantangan Teknis & Solusi
                  </h2>
                  <p className="text-sm text-[#5B6155] mt-1">
                    Kendala yang dihadapi selama proses pembangunan dan cara mengatasinya.
                  </p>
                </div>

                <div className="space-y-4">
                  {challenges.map((c, cIdx) => (
                    <Card key={cIdx} className="p-6">
                      <div className="flex items-start gap-3 mb-2">
                        <AlertTriangle className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs font-bold text-[#DC2626] uppercase tracking-wide block">
                            Kendala #{cIdx + 1}
                          </span>
                          <p className="font-bold text-sm sm:text-base text-[#111111]">
                            {c.problem}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 pl-8 pt-2 border-t border-[#111111]/10 mt-3">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs font-bold text-[#16A34A] uppercase tracking-wide block">
                            Solusi yang Diterapkan
                          </span>
                          <p className="text-xs sm:text-sm text-[#5B6155]">
                            {c.solution}
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Reveal>
            </div>
          )}

          {/* 8. PROYEK LAIN */}
          {otherProjects.length > 0 && (
            <div className="pt-12 border-t-2 border-[#111111]/15">
              <Reveal>
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#5B6155] block mb-1">
                      Rekomendasi
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#111111]">
                      Proyek Lainnya
                    </h3>
                  </div>
                  <Button
                    to="/projects"
                    variant="outline"
                    size="sm"
                  >
                    Lihat Semua
                  </Button>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {otherProjects.map((p) => (
                  <Reveal key={p.slug} delay={0.1}>
                    <ProjectCard project={p} />
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
