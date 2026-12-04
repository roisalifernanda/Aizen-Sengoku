import { useState, useRef } from 'react'
import { profile } from '../data/profile'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import PulseDot from '../components/feedback/PulseDot'
import ContactCard from '../components/cards/ContactCard'
import SectionTitle from '../components/ui/SectionTitle'
import Doodle from '../components/shared/Doodle'
import Reveal from '../components/shared/Reveal'
import Seo from '../components/shared/Seo'
import { Send, CheckCircle2, Clock } from 'lucide-react'

export default function Contact({ onNotify }) {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  // Refs for focusing first error input
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const subjectRef = useRef(null)
  const messageRef = useRef(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error on edit
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!formData.name.trim()) {
      newErrors.name = 'Nama lengkap wajib diisi.'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Alamat email wajib diisi.'
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Format alamat email tidak valid.'
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subjek pesan wajib diisi.'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Pesan wajib diisi.'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Pesan harus berisi minimal 10 karakter.'
    }

    setErrors(newErrors)

    // Focus first error field
    if (newErrors.name && nameRef.current) {
      nameRef.current.focus()
    } else if (newErrors.email && emailRef.current) {
      emailRef.current.focus()
    } else if (newErrors.subject && subjectRef.current) {
      subjectRef.current.focus()
    } else if (newErrors.message && messageRef.current) {
      messageRef.current.focus()
    }

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validate()) return

    setIsSubmitting(true)
    setSuccessMessage('')

    // Button loader approx 1.2s as specified in PRD
    setTimeout(() => {
      setIsSubmitting(false)
      const demoMsg = 'Ini tampilan demo, pesan belum benar-benar terkirim.'
      setSuccessMessage(demoMsg)
      onNotify?.(demoMsg)
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
    }, 1200)
  }

  return (
    <>
      <Seo
        title="Hubungi Saya"
        description={`Hubungi ${profile.brand} untuk peluang kerja sama, rekrutmen Fullstack Developer, atau proyek web.`}
      />

      <div className="pt-8 sm:pt-14 pb-20 sm:pb-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative">
            <Reveal>
              <SectionTitle
                eyebrow="Tersedia untuk Peluang Baru"
                title="Yuk, ngobrol!"
                highlight="ngobrol!"
                subtitle="Apakah Anda memiliki lowongan Fullstack Developer atau ide proyek yang ingin diwujudkan? Silakan hubungi saya."
              />
            </Reveal>

            {/* Doodles around title */}
            <div className="absolute top-2 right-4 sm:right-20 hidden sm:block">
              <Doodle name="brackets" size="md" />
            </div>
            <div className="absolute top-6 left-6 hidden sm:block">
              <Doodle name="heart" size="sm" />
            </div>
          </div>

          {/* 4. STATUS KETERSEDIAAN & ESTIMASI BALASAN */}
          <Reveal delay={0.1}>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
              <PulseDot text={profile.availableText} />
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0_#111111] text-xs sm:text-sm font-bold text-[#111111]">
                <Clock className="w-4 h-4 text-[#5B6155]" />
                <span>Estimasi Balasan: {profile.replyEstimate}</span>
              </div>
            </div>
          </Reveal>

          {/* 2 & 3. DUA KOLOM: KARTU KONTAK & FORMULIR DEMO */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Contact Info Card (5 cols) */}
            <div className="lg:col-span-5">
              <Reveal delay={0.2}>
                <ContactCard onNotify={onNotify} />
              </Reveal>
            </div>

            {/* Right: Demo Form (7 cols) */}
            <div className="lg:col-span-7">
              <Reveal delay={0.25}>
                <Card className="p-6 sm:p-8">
                  <div className="mb-6 pb-4 border-b-2 border-[#111111]/10 flex items-center justify-between">
                    <div>
                      <h3 className="font-extrabold text-xl text-[#111111]">
                        Kirim Pesan
                      </h3>
                      <p className="text-xs text-[#5B6155] mt-0.5">
                        Formulir interaktif (tampilan demo)
                      </p>
                    </div>
                    <span className="text-[11px] font-bold bg-[#C8F135] text-[#111111] px-2.5 py-1 rounded-full border border-[#111111]">
                      Mode Demo
                    </span>
                  </div>

                  {/* Success Alert Banner */}
                  {successMessage && (
                    <div className="mb-6 p-4 rounded-2xl bg-[#C8F135]/40 border-2 border-[#111111] flex items-start gap-3 shadow-[2px_2px_0_#111111]">
                      <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm font-bold text-[#111111]">
                        {successMessage}
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {/* Nama Lengkap */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-bold text-[#111111] uppercase tracking-wide mb-1"
                      >
                        Nama Lengkap <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        ref={nameRef}
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Contoh: Budi Santoso"
                        className={`w-full px-4 py-2.5 bg-white border-2 rounded-xl text-sm text-[#111111] font-medium transition-all ${
                          errors.name
                            ? 'border-[#DC2626] bg-[#FEF2F2]'
                            : 'border-[#111111] focus:bg-[#F5F7EE]'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs font-bold text-[#DC2626] mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold text-[#111111] uppercase tracking-wide mb-1"
                      >
                        Alamat Email <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        ref={emailRef}
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="nama@perusahaan.com"
                        className={`w-full px-4 py-2.5 bg-white border-2 rounded-xl text-sm text-[#111111] font-medium transition-all ${
                          errors.email
                            ? 'border-[#DC2626] bg-[#FEF2F2]'
                            : 'border-[#111111] focus:bg-[#F5F7EE]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs font-bold text-[#DC2626] mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Subjek */}
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-bold text-[#111111] uppercase tracking-wide mb-1"
                      >
                        Subjek <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        ref={subjectRef}
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Tawaran Wawancara / Proyek Baru"
                        className={`w-full px-4 py-2.5 bg-white border-2 rounded-xl text-sm text-[#111111] font-medium transition-all ${
                          errors.subject
                            ? 'border-[#DC2626] bg-[#FEF2F2]'
                            : 'border-[#111111] focus:bg-[#F5F7EE]'
                        }`}
                      />
                      {errors.subject && (
                        <p className="text-xs font-bold text-[#DC2626] mt-1">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Pesan */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-bold text-[#111111] uppercase tracking-wide mb-1"
                      >
                        Pesan <span className="text-[#DC2626]">*</span>
                      </label>
                      <textarea
                        ref={messageRef}
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tuliskan rincian pesan atau tawaran kerja sama di sini..."
                        className={`w-full px-4 py-2.5 bg-white border-2 rounded-xl text-sm text-[#111111] font-medium transition-all resize-y ${
                          errors.message
                            ? 'border-[#DC2626] bg-[#FEF2F2]'
                            : 'border-[#111111] focus:bg-[#F5F7EE]'
                        }`}
                      />
                      {errors.message && (
                        <p className="text-xs font-bold text-[#DC2626] mt-1">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="primary"
                        size="md"
                        loading={isSubmitting}
                        loadingText="Memproses..."
                        icon={Send}
                        iconPosition="right"
                        className="w-full justify-center"
                      >
                        Kirim Pesan
                      </Button>
                    </div>
                  </form>
                </Card>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
