export const experience = [
  {
    kind: "magang", // magang | proyek
    title: "Programmer Frontend dan Backend",
    place: "Seven Inc, Yogyakarta",
    period: "Jul 2025 - Sep 2025",
    points: [
      "Membangun website company profile dinamis dengan antarmuka publik dan admin memakai Laravel 12, React, dan Tailwind CSS, mencakup 6 modul CRUD (About, News, Bisnis Kami, Internship, Lowongan Kerja, Kontak) dan seleksi pelamar 3 tahap dengan pesan otomatis lewat WhatsApp (Fonnte).",
      "Membuat API login dan signup berbasis JWT dengan 5 pengamanan: hash password bcrypt, batas login gagal, masa berlaku token, validasi role di backend, dan cookie HttpOnly.",
      "Menguji halaman lowongan dengan 200 data dummy pelamar dalam 1 hari, lalu menambahkan cache untuk mengatasi database yang berat dan queue untuk memperbaiki export PDF.",
    ],
  },
  {
    kind: "proyek",
    title: "Anggrek Laundry",
    place: "",
    period: "Nov 2026 - Sekarang",
    points: [
      "Membuat website agar pelanggan bisa memesan atau menghubungi laundry tanpa datang ke toko.",
      "Memakai React JavaScript dan Tailwind CSS, dikerjakan sendiri dari desain sampai deploy di Vercel.",
      "Menambahkan kalkulator harga per kg, tabel tarif layanan Reguler dan Ekspres, serta halaman Frequently Asked Questions (FAQ) seputar proses cucian agar pelanggan tahu biaya dan alur sebelum order.",
    ],
  },
  {
    kind: "proyek",
    title: "Website Portfolio Aizen Sengoku",
    place: "",
    period: "Okt 2025 - Sekarang",
    points: [
      "Menampilkan profil profesional, latar belakang pendidikan, dan keterampilan teknis sebagai Fullstack Developer.",
      "Mendokumentasikan 4 sampai 5 proyek website dan aplikasi, lengkap dengan deskripsi, fitur, kontribusi, dan teknologi yang digunakan.",
      "Menyediakan sertifikasi, tautan GitHub, dan kontak agar recruiter bisa melihat hasil kerja dan menghubungi langsung.",
    ],
  },
];
