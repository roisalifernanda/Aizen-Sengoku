import { profile } from '../data/profile'
import { tools } from '../data/tools'
import { projects } from '../data/projects'
import Button from '../components/ui/Button'
import SectionTitle from '../components/ui/SectionTitle'
import StatBox from '../components/ui/StatBox'
import PulseDot from '../components/feedback/PulseDot'
import ToolCard from '../components/cards/ToolCard'
import ProjectCard from '../components/cards/ProjectCard'
import Reveal from '../components/shared/Reveal'
import ScrambleText from '../components/shared/ScrambleText'
import Doodle from '../components/shared/Doodle'
import Seo from '../components/shared/Seo'
import { useCvDownload } from '../hooks/useCvDownload'
import { FileText, Download, ArrowRight, Briefcase, FolderCheck, Code2 } from 'lucide-react'

export default function Home({ onNotify }) {
  const { isDownloading, downloadCv } = useCvDownload(onNotify)

  // Filter featured projects (maximum 3)
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3)

  return (
    <>
      <Seo
        title="Fullstack Developer"
        description={`${profile.brand} - Fullstack Developer. ${profile.tagline}`}
      />

      {/* 1. HERO SECTION */}
      <section className="relative pt-8 sm:pt-16 pb-16 sm:pb-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left">
              <Reveal>
                <div className="inline-block mb-4">
                  <PulseDot text={profile.availableText} />
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.1] mb-6">
                  Halo, saya <span className="underline decoration-wavy decoration-[#C8F135]">{profile.fullName}</span>,{' '}
                  <span className="relative inline-block bg-[#C8F135] text-[#111111] px-3 py-1 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0_#111111] rotate-[-1deg] mt-1 sm:mt-0">
                    <ScrambleText text={profile.role} />
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="text-base sm:text-lg text-[#5B6155] max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
                  {profile.tagline}
                </p>
              </Reveal>

              {/* 2. TOMBOL AKSI */}
              <Reveal delay={0.3}>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
                  <Button
                    href={profile.cv.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                    icon={FileText}
                  >
                    Preview CV
                  </Button>
                  <Button
                    onClick={downloadCv}
                    loading={isDownloading}
                    loadingText="Memproses..."
                    variant="secondary"
                    size="md"
                    icon={Download}
                  >
                    Download CV
                  </Button>
                  <Button
                    to="/contact"
                    variant="outline"
                    size="md"
                    icon={ArrowRight}
                    iconPosition="right"
                  >
                    Hubungi Saya
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Right Avatar & Doodles */}
            <div className="relative shrink-0 flex items-center justify-center">
              <Reveal delay={0.2}>
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-[32px] bg-[#C8F135] border-3 border-[#111111] shadow-[8px_8px_0_#111111] p-3 overflow-visible">
                  {/* Decorative background shape inside frame */}
                  <div className="w-full h-full rounded-[24px] bg-[#C8F135] border-2 border-[#111111] flex items-center justify-center overflow-hidden">
                    <img
                      src={profile.avatar}
                      alt={`Foto Profil ${profile.fullName}`}
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                  </div>

                  {/* Floating Doodles */}
                  <div className="absolute -top-6 -left-6">
                    <Doodle name="code" size="md" />
                  </div>
                  <div className="absolute -bottom-5 -right-5">
                    <Doodle name="cursor" size="md" />
                  </div>
                  <div className="absolute -top-4 -right-6">
                    <Doodle name="star" size="sm" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* 3. ANGKA RINGKAS (STATBOX DENGAN ANIMASI COUNT & STAGGER) */}
          <div className="mt-16 sm:mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
              {profile.stats.map((stat, idx) => {
                const statIcons = [Briefcase, FolderCheck, Code2]
                return (
                  <StatBox
                    key={idx}
                    value={stat.value}
                    label={stat.label}
                    delay={idx * 0.22}
                    icon={statIcons[idx % statIcons.length]}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. TECH STACK SECTION */}
      <section className="py-16 sm:py-24 bg-white/60 border-y-2 border-[#111111]">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <SectionTitle
              eyebrow="Keahlian"
              title="Tech Stack & Tools"
              highlight="Tools"
              subtitle="Teknologi dan perangkat lunak yang saya gunakan untuk mewujudkan solusi digital berkualitas tinggi."
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {tools.map((tool, idx) => (
              <Reveal key={tool.name} delay={idx * 0.08} className="h-full">
                <ToolCard
                  name={tool.name}
                  group={tool.group}
                  desc={tool.desc}
                  icon={tool.icon}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROYEK UNGGULAN SECTION */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-4">
            <Reveal className="text-center sm:text-left">
              <span className="inline-block bg-white text-[#111111] font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0_#111111] mb-2">
                Portfolio
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111111] tracking-tight">
                Proyek <span className="relative inline-block bg-[#C8F135] text-[#111111] px-2.5 py-0.5 rounded-xl border-2 border-[#111111] shadow-[3px_3px_0_#111111] rotate-[-1deg]">Unggulan</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <Button
                to="/projects"
                variant="secondary"
                size="sm"
                icon={ArrowRight}
                iconPosition="right"
              >
                Lihat Semua Proyek
              </Button>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((proj, idx) => (
              <Reveal key={proj.slug} delay={idx * 0.2} className="h-full">
                <ProjectCard project={proj} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROSES KERJA SECTION */}
      <section className="py-16 sm:py-24 bg-white/60 border-y-2 border-[#111111]">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <SectionTitle
              eyebrow="Metodologi"
              title="Alur Proses Kerja"
              highlight="Kerja"
              subtitle="Pendekatan terstruktur dari tahap ideasi hingga produk siap digunakan."
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {profile.process.map((step, idx) => (
              <Reveal key={idx} delay={idx * 0.15} className="h-full">
                <div
                  className="bg-white border-2 border-[#111111] rounded-[24px] p-6 shadow-[4px_4px_0_#111111] relative group hover:-translate-y-1 transition-transform h-full"
                >
                  <div className="w-10 h-10 rounded-full bg-[#C8F135] border-2 border-[#111111] font-extrabold text-lg flex items-center justify-center text-[#111111] shadow-[2px_2px_0_#111111] mb-4">
                    {idx + 1}
                  </div>
                  <h3 className="font-extrabold text-xl text-[#111111] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B6155] leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. AJAKAN KONTAK SECTION */}
      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <div className="relative bg-[#C8F135] border-3 border-[#111111] rounded-[32px] p-8 sm:p-14 text-center shadow-[8px_8px_0_#111111] overflow-hidden">
              {/* Decorative doodles */}
              <div className="absolute top-4 left-6 hidden sm:block">
                <Doodle name="brackets" size="md" />
              </div>
              <div className="absolute bottom-6 right-8 hidden sm:block">
                <Doodle name="heart" size="md" />
              </div>
              <div className="absolute top-6 right-10 hidden sm:block">
                <Doodle name="arrow" size="md" />
              </div>

              <span className="inline-block bg-white text-[#111111] font-bold text-xs uppercase tracking-wider px-3.5 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0_#111111] mb-4">
                Kolaborasi & Peluang
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight mb-4">
                Tertarik bekerja sama?
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-[#111111] max-w-xl mx-auto font-medium leading-relaxed mb-8">
                Saya selalu terbuka untuk mendiskusikan peluang kerja, proyek pengembangan web, atau sekadar bertukar wawasan teknis.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  to="/contact"
                  variant="dark"
                  size="lg"
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  Mulai Diskusi
                </Button>
                <Button
                  href={profile.cv.file}
                  target="_blank"
                  variant="secondary"
                  size="lg"
                  icon={FileText}
                >
                  Lihat CV
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
