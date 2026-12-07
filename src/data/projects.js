export const projects = [
  {
    slug: "company-profile",
    name: "Company Profile Seven Inc",
    type: "fullstack",
    featured: true,
    summary: "Website company profile dinamis Seven Inc dibangun selama magang 2 bulan untuk menampilkan profil perusahaan, unit usaha multisektor, dan visi misi.",
    role: "Fullstack Developer",
    period: "Jul 2025 - Sep 2025",
    cover: "/assets/images/Seven-Inc-1.jpg",
    gallery: [
      "/assets/images/Seven-Inc-1.jpg",
      "/assets/images/Seven-Inc-2.jpg",
      "/assets/images/Seven-Inc-3.jpg",
    ],
    background: "Seven Inc berdiri tahun 2010 di Yogyakarta sebagai usaha pakaian lokal Twelve Inc. Perusahaan tumbuh dari ritel pakaian pria dan jasa konveksi Rumah Konveksi. Tahun 2017, nama berubah jadi Seven Inc dengan makna (Pitulungan) atau pertolongan dan solusi. Unit usaha meluas ke teknologi lewat Seven Tech, penitipan barang Titipsini, program magang Magangjogja, serta pengiriman paket Ambilpaket. Perusahaan menjalankan tujuh divisi inti untuk mewujudkan visi menjadi perusahaan multisektor terkuat di Indonesia.",
    features: [
      "[Katalog produk interaktif dengan fitur pencarian dan filter]",
      "[Manajemen keranjang belanja realtime dan ringkasan pesanan]",
      "[Dashboard admin untuk mengelola stok produk dan transaksi]",
      "[Tampilan ramah ponsel dengan tata letak adaptif]",
    ],
    stack: {
      frontend: ["JavaScript", "React", "Tailwind CSS", "Vite"],
      backend: ["PHP", "Laravel"],
      database: ["MySQL"],
    },
    challenges: [
      {
        problem: "[Waktu muat halaman lambat ketika menampilkan banyak gambar produk berkualitas tinggi.]",
        solution: "[Mengonversi aset gambar ke format WebP, menerapkan lazy-loading, dan pagination data.]",
      },
      {
        problem: "[State keranjang belanja sering hilang saat pengguna me-refresh halaman.]",
        solution: "[Menyimpan state tersinkronisasi di LocalStorage dengan React Context API.]",
      },
    ],
    links: {
      demo: "https://seven-inc-three.vercel.app/",
      source: "https://github.com/brekele28/Seven-Inc",
    },
  },
  {
    slug: "anggrek-laundry",
    name: "Website Anggrek Laundry",
    type: "frontend",
    featured: true,
    summary: "Website toko laundry milik bulek di Yogyakarta. Calon pelanggan bisa melihat layanan, harga, dan lokasi, lalu menghubungi lewat WhatsApp.",
    role: "Frontend Developer",
    period: "Nov 2026 - Sekarang",
    cover: "/assets/images/Anggrek-Laundry-4.jpg",
    gallery: [
      "/assets/images/Anggrek-Laundry-4.jpg",
      "/assets/images/Anggrek-Laundry-2.jpg",
      "/assets/images/Anggrek-Laundry-3.jpg",
      "/assets/images/Anggrek-Laundry-1.jpg",
      "/assets/images/Anggrek-Laundry-5.jpg",
    ],
    background: "Usaha laundry milik bulek di Yogyakarta belum punya tampilan online. Website ini dibuat agar calon pelanggan di sekitar Yogyakarta mudah mengenal layanan, harga, dan lokasi, lalu menghubungi lewat WhatsApp.",
    features: [
      "Tombol WhatsApp di navbar, melayang di pojok kanan bawah, dan di setiap ajakan pesan, dengan pesan pembuka yang sudah terisi",
      "Lima halaman: Home, Layanan, Harga, Tentang Kami, dan Kontak",
      "Tabel harga Reguler dan Ekspres, plus kalkulator estimasi biaya",
      "Tampilan Mobile-First dengan animasi muncul saat scroll dan berbagai loader",
    ],
    stack: {
      frontend: ["JavaScript", "React", "Tailwind CSS", "Vite"],
    },
    challenges: [
      {
        problem: "Banyak animasi dan loader (full screen loader, skeleton, progress bar, muncul saat scroll) harus tetap terasa halus di HP.",
        solution: "Animasi dibuat sebagai komponen reusable (Reveal, Skeleton, Spinner, ProgressBar) agar konsisten dan mudah diatur di semua halaman.",
      },
      {
        problem: "Kalkulator estimasi harga harus menghitung dua jenis satuan (per kilo dan per potong) dan dua pilihan kecepatan (Reguler dan Ekspres).",
        solution: "Semua layanan dan harga disimpan di satu tempat (folder data), lalu kalkulator menghitung di browser berdasarkan layanan, berat, dan kecepatan yang dipilih.",
      },
      {
        problem: "Tombol WhatsApp tersebar di banyak halaman, dan pesan pembuka yang terisi otomatis harus selalu benar dan konsisten.",
        solution: "Pembuatan tautan WhatsApp dipusatkan di satu fungsi bantu (utils/linkwa), sehingga semua tombol memakai nomor dan pesan pembuka yang sama.",
      },
    ],
    links: {
      demo: "https://anggrek-laundry.vercel.app",
      source: "https://github.com/roisalifernanda/anggrek_laundry",
    },
  },
  {
    slug: "piketin",
    name: "Website Jadwal Piket",
    type: "fullstack",
    featured: true,
    summary: "[Backend API modular dengan autentikasi JWT, validasi skema, dan pencatatan transaksi terenkripsi]",
    role: "[Backend Developer]",
    period: "[Jun 2024 - Jul 2024]",
    cover: "/assets/images/proyek-3.webp",
    gallery: [
      "/assets/images/proyek-3.webp",
    ],
    background: "[Membangun fondasi layanan backend yang terstandarisasi, aman, dan dapat diintegrasikan dengan berbagai platform klien.]",
    features: [
      "[Sistem otentikasi aman berbasis JSON Web Token (JWT)]",
      "[Endpoint CRUD pencatatan mutasi transaksi dengan validasi input]",
      "[Dokumentasi API interaktif menggunakan Swagger / OpenAPI]",
    ],
    stack: {
      frontend: ["Swagger UI"],
      backend: ["Node.js", "Express.js"],
      database: ["PostgreSQL", "Prisma ORM"],
    },
    challenges: [
      {
        problem: "[Query agregasi laporan bulanan membutuhkan waktu pemrosesan yang cukup lama.]",
        solution: "[Membuat indeks komposit pada kolom tanggal dan relasi id transaksi serta mengoptimalkan query SQL.]",
      },
    ],
    links: {
      demo: "",
      source: "",
    },
  },
];
