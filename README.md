# Portfolio AizenSengoku — Fullstack Developer

Website portfolio profesional dengan gaya visual **Maximalism Terkontrol** (aksen lime `#C8F135`, latar `#F5F7EE`, kartu putih kapsul bergaris tepi hitam tegas 2px `#111111`, doodle tangan bertema developer, dan transisi halus). Dibangun khusus untuk memikat perhatian Recruiter dan HRD perusahaan dalam 5 detik pertama.

---

## 🚀 Fitur Utama

1. **Akses Cepat CV**:
   - **Preview CV**: Membuka file PDF di tab baru (`target="_blank"`, `rel="noopener noreferrer"`).
   - **Download CV**: Mengunduh file PDF secara langsung disertai indikator tombol loader (~800ms) dan notifikasi toast.
2. **Navigasi Responsif Berkarakter**:
   - **Desktop (≥ 768px)**: Navbar atas tetap (sticky) dengan logo kapsul AS, link navigasi, dan tombol Download CV.
   - **Ponsel / Tablet (< 768px)**: Floating Bottom Navigation capsule dengan tombol tengah menonjol untuk Download CV (mendukung safe-area inset).
3. **5 Halaman Lengkap**:
   - **Home (`/`)**: Hero dengan status "Terbuka untuk kerja", tombol aksi utama, ringkasan angka statistik (`StatBox`), grid Tech Stack, proyek unggulan, alur proses kerja, dan ajakan kontak.
   - **About (`/about`)**: Perkenalan, keahlian teknis & soft skill (format label Pill, bukan persentase), timeline rekam jejak, riwayat pendidikan, sertifikat (`CertCard`), dan fakta singkat.
   - **Projects (`/projects`)**: Filter kategori interaktif (Semua, Fullstack, Frontend, Backend) dengan animasi, grid kartu proyek, dan pesan ramah saat filter kosong.
   - **Project Detail (`/projects/:slug`)**: Template dinamis dengan galeri gambar slider & lightbox (dukungan keyboard Esc), latar belakang masalah, daftar fitur utama, label tech stack, kendala teknis & solusi, tombol Live Demo & GitHub, serta 2 rekomendasi proyek lain.
   - **Contact (`/contact`)**: Kartu informasi kontak dengan fitur **Salin Email ke Clipboard** satu klik, tautan sosial media, dan **Formulir Pesan Interaktif Demo** (validasi realtime, pesan error, fokus otomatis, dan indikator loader).
   - **NotFound (`*`)**: Penanganan rute 404 ramah dengan tombol kembali ke beranda.
4. **Indikator & Umpan Balik (Feedback)**:
   - **Page Loader**: Animasi inisial AS berlatar lime pada kunjungan pertama per sesi (`sessionStorage`).
   - **Scroll Progress Bar**: Garis lime interaktif di tepi paling atas layar.
   - **Tombol Kembali ke Atas**: Muncul otomatis setelah scroll melewati 600px.
   - **Toast Global**: Umpan balik langsung saat salin email, unduh CV, dan pengiriman formulir demo.

---

## 🛠️ Tech Stack

* **Framework UI**: React 19
* **Build Tool**: Vite
* **Styling**: Tailwind CSS v4
* **Routing**: React Router v7
* **Animasi**: Framer Motion
* **Ikon**: Lucide React & React Icons (Simple Icons & FontAwesome 6)
* **SEO**: react-helmet-async
* **Font**: Fontsource (Plus Jakarta Sans & Inter)

---

## 💻 Cara Menjalankan Project

### 1. Masuk ke folder frontend
```bash
cd frontend
```

### 2. Jalankan server pengembangan (Development)
```bash
npm run dev
```
Buka browser di alamat yang muncul di terminal (biasanya `http://localhost:5173`).

### 3. Build untuk Produksi
```bash
npm run build
```
Hasil build siap deploy akan berada di dalam folder `frontend/dist`.

### 4. Pratinjau Hasil Build
```bash
npm run preview
```

---

## 📝 Panduan Mengganti Data Pribadi (Placeholder)

Seluruh data konten dipusatkan di folder `src/data/`. Anda **tidak perlu mengutak-atik komponen UI** untuk mengubah teks atau data profil.

### 1. Profil Utama & Kontak (`src/data/profile.js`)
* Ganti `brand`, `fullName`, `role`, dan `tagline`.
* Ubah data kontak: `email`, `linkedin`, `github`, `whatsapp`.
* Sesuaikan angka pengalaman pada `stats`: `value` dan `label`.
* Perbarui teks bio pada array `about`.
* Ubah data lokasi, bahasa, dan ketersediaan kerja pada `facts`.
* Sesuaikan nama institusi dan jurusan pada `education`.

### 2. Tech Stack & Alat (`src/data/tools.js`)
* Tambahkan atau kurangi keahlian pada array `tools`.
* Tentukan `group`: `"frontend"`, `"backend"`, atau `"database-tools"`.
* Gunakan nama ikon dari pustaka `react-icons/si` (contoh: `SiReact`, `SiNodedotjs`, `SiPostgresql`).

### 3. Portofolio Proyek (`src/data/projects.js`)
* Tambahkan proyek baru atau edit yang sudah ada.
* Pastikan `slug` unik dalam format URL ramah (contoh: `"aplikasi-toko-buku"`).
* Atur `featured: true` jika ingin proyek tampil di halaman depan (Home).
* Masukkan tautan `demo` dan `source` (jika tautan dikosongkan `""`, tombol otomatis tidak ditampilkan di UI).

### 4. Pengalaman Kerja (`src/data/experience.js`)
* Tambahkan rekam jejak pada array `experience`.
* Tentukan `kind`: `"magang"` atau `"proyek"`.
* Isi `title`, `place`, `period`, serta poin-poin tanggung jawab pada `points`.

### 5. Sertifikat (`src/data/certificates.js`)
* Isi nama sertifikat, penerbit, dan tahun perolehan.
* Simpan gambar sertifikat Anda (format WebP, PNG, JPG, atau SVG) di folder `public/assets/certificates/`.
* Masukkan path gambar pada properti `image` (misal: `"/assets/certificates/sertifikat-1.webp"`).
* Saat tombol **Lihat Sertifikat** diklik oleh recruiter, gambar akan langsung dibuka di **tab baru** pada browser.

---

## 📁 Panduan Mengganti File CV & Gambar

### 1. File CV (PDF)
* Simpan file PDF CV Anda ke: `public/cv/cv_roisalifernanda.pdf`.
* Jika ingin mengubah nama file, sesuaikan juga properti `cv.file` dan `cv.downloadName` di `src/data/profile.js`.

### 2. Foto Profil / Avatar
* Ganti file avatar di: `public/assets/images/avatar.webp`.
* Format disarankan: **WebP**, ukuran rasio 1:1 (persegi), resolusi 400×400px hingga 800×800px.

### 3. Gambar Tangkapan Layar Proyek
* Simpan gambar cover dan galeri proyek di folder: `public/assets/images/`.
* Format disarankan: **WebP**, rasio 16:9, resolusi maksimal 1200×675px dengan kompresi di bawah 200 KB per gambar.

### 4. Gambar Pratinjau Sosial Media (Open Graph)
* Ganti file `public/og-image.png` dengan gambar berukuran 1200×630px untuk pratinjau ketika link dibagikan ke WhatsApp, LinkedIn, atau Twitter/X.

---

## ✅ Daftar Periksa (Audit Checklist) Sebelum Deploy

Pastikan hal-hal berikut sudah dicek sebelum membagikan link ke recruiter:

- [ ] Tidak ada placeholder `[Nama Lengkap]` yang tertinggal di `src/data/profile.js`.
- [ ] Alamat email di `profile.contacts.email` sudah diganti dengan email aktif Anda.
- [ ] Tautan LinkedIn dan GitHub sudah mengarah ke akun profil asli Anda.
- [ ] File PDF CV di `public/cv/` sudah diganti dengan CV asli dan dapat diunduh tanpa kendala.
- [ ] Semua proyek di `src/data/projects.js` memiliki deskripsi, cover, dan link live/source code yang valid.
- [ ] `npm run build` berjalan sukses tanpa ada warning atau error.

---

## 🌐 Panduan Deploy

### Deploy ke Vercel (Disarankan)
1. Push repositori ini ke GitHub.
2. Buka [Vercel](https://vercel.com) dan hubungkan akun GitHub Anda.
3. Klik **Add New Project** lalu pilih repositori `my-project-two`.
4. Pada pengaturan **Root Directory**, pilih folder `frontend`.
5. Klik **Deploy**. Vercel akan otomatis mendeteksi konfigurasi Vite dan menyajikan website secara instan!
