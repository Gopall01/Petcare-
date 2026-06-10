'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  CalendarCheck,
  MapPin,
  Users,
  Sparkles,
  Clock4,
  MessageCircle,
  Phone,
  Mail,
  ClipboardList,
  ChevronDown,
  Rocket,
  Award,
  Sparkles as Sparkle,
} from 'lucide-react'

const services = [
  {
    title: 'Pemeriksaan Lengkap',
    description: 'Deteksi dini penyakit dan pemeriksaan kesehatan hewan secara menyeluruh.',
    icon: <Stethoscope size={24} className="text-teal-600" />,
  },
  {
    title: 'Vaksinasi & Imunisasi',
    description: 'Proteksi optimal untuk hewan peliharaan dari penyakit menular.',
    icon: <ShieldCheck size={24} className="text-teal-600" />,
  },
  {
    title: 'Rawat Inap & Operasi',
    description: 'Perawatan intensif dengan fasilitas ruang perawatan modern.',
    icon: <HeartPulse size={24} className="text-teal-600" />,
  },
  {
    title: 'Konsultasi Online',
    description: 'Konsultasi cepat melalui aplikasi untuk keluhan ringan dan tindak lanjut.',
    icon: <CalendarCheck size={24} className="text-teal-600" />,
  },
]

const advantages = [
  {
    title: 'Tim Dokter Profesional',
    description: 'Dokter hewan berpengalaman dengan pendekatan medis dan kasih sayang.',
    icon: <Users size={22} className="text-teal-600" />,
  },
  {
    title: 'Fasilitas Modern',
    description: 'Ruang perawatan bersih, peralatan lengkap, dan layanan mendukung.',
    icon: <Sparkles size={22} className="text-teal-600" />,
  },
  {
    title: 'Booking Mudah',
    description: 'Jadwal janji temu dapat diatur langsung melalui aplikasi kapan saja.',
    icon: <Clock4 size={22} className="text-teal-600" />,
  },
  {
    title: 'Lokasi Strategis',
    description: 'Klinik mudah dijangkau dengan alamat jelas dan lingkungan nyaman.',
    icon: <MapPin size={22} className="text-teal-600" />,
  },
]

const testimonials = [
  {
    name: 'Sari Putri',
    role: 'Pemilik Anjing',
    comment: 'Pelayanan cepat dan dokter sangat ramah. Anjing kami mendapatkan perawatan terbaik dan notifikasi obat yang jelas.',
  },
  {
    name: 'Budi Santoso',
    role: 'Pemilik Kucing',
    comment: 'Booking online mudah, ruang klinik bersih, dan hasil pemeriksaan transparan. Sangat membantu.',
  },
]

const steps = [
  {
    title: 'Daftar dan masuk',
    description: 'Buat akun atau masuk dengan mudah untuk mengelola data hewan dan riwayat medis.',
    icon: <ClipboardList size={24} className="text-teal-600" />,
  },
  {
    title: 'Pilih layanan',
    description: 'Pilih layanan pemeriksaan, vaksinasi, atau konsultasi sesuai kebutuhan hewan peliharaan Anda.',
    icon: <CalendarCheck size={24} className="text-teal-600" />,
  },
  {
    title: 'Konfirmasi janji',
    description: 'Tentukan tanggal kunjungan, isi data hewan, dan terima konfirmasi secara instan.',
    icon: <Clock4 size={24} className="text-teal-600" />,
  },
  {
    title: 'Dapatkan pengingat',
    description: 'Terima notifikasi jadwal kontrol, obat, dan layanan follow-up dari aplikasi.',
    icon: <HeartPulse size={24} className="text-teal-600" />,
  },
]

const doctors = [
  {
    name: 'Dr. Nina Kartika',
    title: 'Spesialis Penyakit Dalam Hewan',
    description: 'Berpengalaman menangani anjing, kucing, dan hewan kecil dengan pendekatan komprehensif.',
  },
  {
    name: 'Dr. Rudi Santoso',
    title: 'Dokter Bedah Hewan',
    description: 'Ahli bedah hewan untuk operasi soft tissue dan perawatan pasca operasi.',
  },
  {
    name: 'Dr. Ayu Lestari',
    title: 'Konsultan Nutrisi Hewan',
    description: 'Memberi saran diet dan perawatan untuk kesehatan optimal hewan peliharaan.',
  },
]

const faqItems = [
  {
    question: 'Bagaimana cara membuat janji temu?',
    answer: 'Masuk ke akun, pilih tanggal dan waktu, lalu isi data hewan. Sistem akan mengirimkan konfirmasi dan pengingat otomatis.',
  },
  {
    question: 'Apakah tersedia layanan darurat?',
    answer: 'Ya, kami menyediakan layanan darurat dengan respons cepat untuk kasus kritis di jam operasional.',
  },
  {
    question: 'Bisakah saya melihat riwayat medis hewan di aplikasi?',
    answer: 'Tentu. Semua riwayat pemeriksaan, resep, dan invoice tersimpan di akun Anda dan bisa diakses kapan saja.',
  },
]

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <main className="bg-gradient-to-b from-teal-50 via-white to-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight text-teal-700">PetCare Clinic</Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <Link href="#services" className="transition hover:text-teal-700">Layanan</Link>
            <Link href="#about" className="transition hover:text-teal-700">Tentang</Link>
            <Link href="#team" className="transition hover:text-teal-700">Tim</Link>
            <Link href="#faq" className="transition hover:text-teal-700">FAQ</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden rounded-full border border-teal-600 px-5 py-2 text-sm font-semibold text-teal-700 transition hover:bg-teal-50 md:inline-flex">
              Masuk
            </Link>
            <Link href="/login" className="rounded-full bg-teal-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700">
              Buat Janji
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 to-white py-20 lg:py-28">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-800">
                Klinik Hewan Modern & Nyaman
              </span>
              <h1 className="mt-8 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                Solusi kesehatan hewan yang membuat pemilik lebih tenang dan hewan lebih sehat.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Dengan sistem manajemen janji temu, rekam medis digital, dan tim dokter ahli, PetCare Clinic membantu Anda merawat hewan peliharaan dengan lebih mudah dan nyaman.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/login" className="inline-flex items-center justify-center rounded-full bg-teal-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700">
                  Jadwalkan Kunjungan
                </Link>
                <Link href="/login" className="inline-flex items-center justify-center rounded-full border border-teal-600 bg-white px-7 py-3 text-sm font-semibold text-teal-700 transition hover:bg-teal-50">
                  Eksplor Fitur Client
                </Link>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.75rem] bg-white p-5 shadow-sm">
                  <p className="text-3xl font-bold text-teal-600">8+</p>
                  <p className="mt-2 text-sm text-slate-600">Layanan medis tersedia</p>
                </div>
                <div className="rounded-[1.75rem] bg-white p-5 shadow-sm">
                  <p className="text-3xl font-bold text-teal-600">20+</p>
                  <p className="mt-2 text-sm text-slate-600">Dokter hewan profesional</p>
                </div>
                <div className="rounded-[1.75rem] bg-white p-5 shadow-sm">
                  <p className="text-3xl font-bold text-teal-600">99%</p>
                  <p className="mt-2 text-sm text-slate-600">Kepuasan pelanggan</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-12 top-10 h-32 w-32 rounded-full bg-teal-200 opacity-60 blur-3xl" />
              <div className="absolute -right-10 bottom-12 h-40 w-40 rounded-full bg-cyan-200 opacity-60 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-teal-50 p-8 shadow-[0_30px_70px_rgba(15,23,42,0.12)]">
                <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-700">Selamat Datang</p>
                      <h2 className="mt-3 text-2xl font-semibold text-slate-900">PetCare Clinic</h2>
                    </div>
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-teal-100 text-teal-700">
                      <Rocket size={24} />
                    </div>
                  </div>
                  <div className="mt-8 grid gap-4">
                    <div className="rounded-[1.5rem] bg-slate-100 p-6">
                      <p className="text-sm font-semibold text-slate-900">Layanan cepat & transparan</p>
                      <p className="mt-2 text-sm text-slate-600">Booking, notifikasi, dan riwayat medis di satu aplikasi.</p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-3xl bg-teal-50 p-4">
                        <p className="text-sm font-semibold text-teal-700">Pemeriksaan</p>
                        <p className="mt-2 text-sm text-slate-600">Cek kesehatan penuh anjing dan kucing.</p>
                      </div>
                      <div className="rounded-3xl bg-teal-50 p-4">
                        <p className="text-sm font-semibold text-teal-700">Konsultasi</p>
                        <p className="mt-2 text-sm text-slate-600">Online atau tatap muka sesuai kebutuhan.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="container mx-auto px-6 py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">Tentang Klinik</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Layanan kesehatan hewan dengan pendekatan terpercaya dan personal.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Klinik kami menggabungkan keahlian medis, fasilitas modern, dan teknologi aplikasi agar perawatan hewan peliharaan Anda berjalan lancar dan nyaman.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <Award size={20} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">Standar Perawatan Tinggi</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Protokol klinis ketat untuk kenyamanan dan keselamatan hewan.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <Sparkle size={20} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">Layanan Lengkap</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Mulai dari pemeriksaan rutin hingga rawat inap dan operasi.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">Cara Kerja</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Mulai layanan klinik hewan dalam beberapa langkah</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Proses booking dan perawatan hewan menjadi lebih cepat dengan aplikasi yang dirancang untuk pemilik hewan dan tim klinik.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <div key={step.title} className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-teal-50">
                {step.icon}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">Layanan Unggulan</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Layanan Komprehensif untuk Kesehatan Hewan</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Pilih layanan yang sesuai kebutuhan hewan Anda dan dapatkan penanganan profesional dari tim kami.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div key={service.title} className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-teal-50">
                {service.icon}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">Kenapa Pilih PetCare</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Pengalaman perawatan hewan yang ramah, cepat, dan dapat diandalkan.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Kami mendukung pemilik hewan dengan pelayanan yang mudah, informasi transparan, dan tindakan medis yang tepat untuk tiap kebutuhan hewan kesayangan.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {advantages.map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50">
                  {item.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="container mx-auto px-6 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">Tim Dokter</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Dokter hewan profesional kami</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Tim medis berlisensi yang siap menangani perawatan, operasi, dan konsultasi kesehatan hewan peliharaan Anda.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {doctors.map((doctor) => (
            <div key={doctor.name} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-teal-50 text-teal-700">
                <Users size={24} />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">{doctor.name}</h3>
              <p className="mt-2 text-sm font-semibold text-teal-700">{doctor.title}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{doctor.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 py-16 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">Testimoni Pelanggan</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Cerita dari pemilik hewan yang puas</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Lihat bagaimana layanan kami membantu hewan peliharaan tetap sehat, aman, dan nyaman.
              </p>
            </div>

            <div className="grid gap-4">
              {testimonials.map((item) => (
                <div key={item.name} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                      <MessageCircle size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{item.name}</p>
                      <p className="text-sm text-slate-500">{item.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-6 text-slate-600">“{item.comment}”</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 pb-20 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">Pertanyaan Umum</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Masih ada pertanyaan? Kami siap membantu.</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
              Informasi cepat untuk membantu Anda memahami layanan, proses booking, dan manfaat aplikasi klinik hewan kami.
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <button
                  key={faq.question}
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full rounded-[1.5rem] border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:border-teal-300"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-900">{faq.question}</p>
                    </div>
                    <ChevronDown className={`transition ${isOpen ? 'rotate-180' : ''}`} />
                  </div>
                  {isOpen ? <p className="mt-4 text-sm leading-6 text-slate-600">{faq.answer}</p> : null}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 pb-20 lg:pb-28">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">Hubungi Kami</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Siap membantu semua kebutuhan kesehatan hewan Anda.</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Hubungi kami untuk informasi lebih lanjut, jadwal kunjungan, atau layanan khusus hewan peliharaan Anda.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-3xl bg-slate-50 p-5">
                <div className="flex items-center gap-3 text-teal-700">
                  <Phone size={20} />
                  <span className="font-semibold text-slate-900">(021) 1234 5678</span>
                </div>
                <p className="mt-3 text-sm text-slate-600">Layanan pelanggan dan booking janji temu.</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <div className="flex items-center gap-3 text-teal-700">
                  <Mail size={20} />
                  <span className="font-semibold text-slate-900">info@petcareclinic.id</span>
                </div>
                <p className="mt-3 text-sm text-slate-600">Kirim pertanyaan, permintaan resep, atau bantuan akun.</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <div className="flex items-center gap-3 text-teal-700">
                  <MapPin size={20} />
                  <span className="font-semibold text-slate-900">Jalan Sehat No. 12, Jakarta</span>
                </div>
                <p className="mt-3 text-sm text-slate-600">Lokasi klinik dengan akses mudah dan parkir nyaman.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
        <div className="container mx-auto px-6 py-12 lg:flex lg:items-center lg:justify-between">
          <div>
            <p className="text-xl font-semibold text-white">PetCare Clinic</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
              Klinik hewan terpercaya dengan layanan lengkap untuk hewan peliharaan Anda. Booking mudah, dokter profesional, dan dukungan penuh setiap saat.
            </p>
          </div>
          <div className="mt-8 grid gap-4 text-sm text-slate-400 sm:grid-cols-3 lg:mt-0 lg:text-right">
            <div>
              <p className="font-semibold text-white">Layanan</p>
              <p className="mt-3">Pemeriksaan</p>
              <p>Vaksinasi</p>
              <p>Rawat Inap</p>
            </div>
            <div>
              <p className="font-semibold text-white">Perusahaan</p>
              <p className="mt-3">Tentang Kami</p>
              <p>Karir</p>
              <p>Hubungi</p>
            </div>
            <div>
              <p className="font-semibold text-white">Bantuan</p>
              <p className="mt-3">FAQ</p>
              <p>Privacy</p>
              <p>Syarat & Ketentuan</p>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 px-6 py-6 text-center text-sm text-slate-500">
          © 2026 PetCare Clinic. Semua hak dilindungi.
        </div>
      </footer>
    </main>
  )
}
