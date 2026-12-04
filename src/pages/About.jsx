import { profile } from '../data/profile'
import { experience } from '../data/experience'
import { certificates } from '../data/certificates'
import { tools } from '../data/tools'
import SectionTitle from '../components/ui/SectionTitle'
import Card from '../components/ui/Card'
import Pill from '../components/ui/Pill'
import CertCard from '../components/cards/CertCard'
import Timeline from '../components/shared/Timeline'
import Reveal from '../components/shared/Reveal'
import Seo from '../components/shared/Seo'
import { GraduationCap, MapPin, Globe, Clock, CheckCircle2 } from 'lucide-react'

export default function About() {
  const technicalSkills = tools.map((t) => t.name)

  return (
    <>
      <Seo
        title="Tentang Saya"
        description={`Profil dan pengalaman profesional ${profile.brand}, Fullstack Developer.`}
      />

      <div className="pt-8 sm:pt-14 pb-20 sm:pb-28">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <SectionTitle
              eyebrow="Profil"
              title="Tentang Saya"
              highlight="Saya"
              subtitle="Mengenal lebih dekat dedikasi, latar belakang, dan etos kerja saya di bidang pengembangan web."
            />
          </Reveal>

          {/* 1. PERKENALAN & FAKTA SINGKAT */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 sm:mb-24">
            {/* Left 2 Cols: Avatar & Bio */}
            <div className="lg:col-span-2 space-y-6">
              <Reveal delay={0.1}>
                <Card className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#C8F135] border-2 border-[#111111] shadow-[3px_3px_0_#111111] p-1.5 shrink-0 overflow-hidden">
                      <img
                        src={profile.avatar}
                        alt={`Foto ${profile.fullName}`}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mb-1">
                        {profile.fullName}
                      </h3>
                      <p className="text-sm font-bold text-[#5B6155] mb-2">
                        {profile.role}
                      </p>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F7EE] border border-[#111111] text-xs font-semibold text-[#111111]">
                        <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>
                        {profile.availableText}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-[#111111] leading-relaxed border-t-2 border-[#111111]/10 pt-5">
                    {profile.about.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </Card>
              </Reveal>
            </div>

            {/* Right 1 Col: Fakta Singkat */}
            <div className="space-y-4">
              <Reveal delay={0.2}>
                <Card className="p-6 space-y-5">
                  <h4 className="font-extrabold text-lg text-[#111111] pb-3 border-b-2 border-[#111111]/10">
                    Fakta Singkat
                  </h4>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-[#F5F7EE] border-2 border-[#111111] shrink-0">
                      <MapPin className="w-4 h-4 text-[#111111]" />
                    </div>
                    <div>
                      <span className="text-xs text-[#5B6155] font-semibold block">Lokasi Domisili</span>
                      <span className="text-sm font-bold text-[#111111]">{profile.facts.location}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-[#F5F7EE] border-2 border-[#111111] shrink-0">
                      <Globe className="w-4 h-4 text-[#111111]" />
                    </div>
                    <div>
                      <span className="text-xs text-[#5B6155] font-semibold block">Bahasa</span>
                      <span className="text-sm font-bold text-[#111111]">
                        {profile.facts.languages.join(', ')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-[#F5F7EE] border-2 border-[#111111] shrink-0">
                      <Clock className="w-4 h-4 text-[#111111]" />
                    </div>
                    <div>
                      <span className="text-xs text-[#5B6155] font-semibold block">Preferensi Kerja</span>
                      <span className="text-sm font-bold text-[#111111]">{profile.facts.availability}</span>
                    </div>
                  </div>
                </Card>
              </Reveal>
            </div>
          </div>

          {/* 2. SKILL DETAIL (PILL, BUKAN PERSENTASE) */}
          <div className="mb-16 sm:mb-24">
            <Reveal>
              <div className="mb-8">
                <span className="inline-block bg-white text-[#111111] font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0_#111111] mb-2">
                  Kompetensi
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                  Keahlian & Kemampuan
                </h3>
                <p className="text-sm text-[#5B6155] mt-1">
                  Kumpulan kemampuan teknis dan soft skill pendukung.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-6">
                <Card className="p-6 sm:p-7">
                  <h4 className="text-xs font-bold text-[#5B6155] uppercase tracking-wider mb-3">
                    Keahlian Teknis (Hard Skills)
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {technicalSkills.map((skill, idx) => (
                      <Pill key={idx} active={idx < 4}>
                        {skill}
                      </Pill>
                    ))}
                  </div>
                </Card>

                <Card className="p-6 sm:p-7">
                  <h4 className="text-xs font-bold text-[#5B6155] uppercase tracking-wider mb-3">
                    Keahlian Pendukung (Soft Skills)
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {profile.skillsSupport.map((skill, idx) => (
                      <Pill key={idx} icon={CheckCircle2}>
                        {skill}
                      </Pill>
                    ))}
                  </div>
                </Card>
              </div>
            </Reveal>
          </div>

          {/* 3. PENGALAMAN (TIMELINE) */}
          <div className="mb-16 sm:mb-24">
            <Reveal>
              <div className="mb-8">
                <span className="inline-block bg-white text-[#111111] font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0_#111111] mb-2">
                  Rekam Jejak
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                  Pengalaman Kerja & Proyek
                </h3>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <Timeline items={experience} />
            </Reveal>
          </div>

          {/* 4. PENDIDIKAN */}
          <div className="mb-16 sm:mb-24">
            <Reveal>
              <div className="mb-8">
                <span className="inline-block bg-white text-[#111111] font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0_#111111] mb-2">
                  Akademik
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                  Latar Belakang Pendidikan
                </h3>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {profile.education.map((edu, idx) => (
                  <Card key={idx} hoverEffect className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#C8F135] border-2 border-[#111111] flex items-center justify-center text-[#111111] shadow-[2px_2px_0_#111111]">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-[#5B6155] bg-[#F5F7EE] px-2.5 py-1 rounded-full border border-[#111111]">
                        {edu.year}
                      </span>
                    </div>
                    <h4 className="font-extrabold text-lg text-[#111111] mb-1">
                      {edu.major}
                    </h4>
                    <p className="text-sm text-[#5B6155] font-semibold">
                      {edu.school}
                    </p>
                  </Card>
                ))}
              </div>
            </Reveal>
          </div>

          {/* 5. SERTIFIKAT */}
          <div>
            <Reveal>
              <div className="mb-8">
                <span className="inline-block bg-white text-[#111111] font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0_#111111] mb-2">
                  Validasi
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                  Sertifikat & Lisensi
                </h3>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {certificates.map((cert, idx) => (
                  <CertCard
                    key={idx}
                    name={cert.name}
                    issuer={cert.issuer}
                    year={cert.year}
                    image={cert.image}
                    link={cert.link}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  )
}
