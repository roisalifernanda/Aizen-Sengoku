export const projects = [
  {
    slug: "e-commerce-platform",
    name: "[Platform E-Commerce Modern]",
    type: "fullstack",
    featured: true,
    summary: "[Platform jual beli online responsif dengan katalog produk dan checkout keranjang belanja]",
    role: "[Fullstack Developer]",
    period: "[Jan 2024 - Mar 2024]",
    cover: "/assets/images/proyek-1.webp",
    gallery: [
      "/assets/images/proyek-1.webp",
      "/assets/images/proyek-1-a.webp",
      "/assets/images/proyek-1-b.webp",
    ],
    background: "[Membantu UMKM memperluas jangkauan pasar melalui toko online yang cepat, aman, dan mudah digunakan oleh pelanggan.]",
    features: [
      "[Katalog produk interaktif dengan fitur pencarian dan filter]",
      "[Manajemen keranjang belanja realtime dan ringkasan pesanan]",
      "[Dashboard admin untuk mengelola stok produk dan transaksi]",
      "[Tampilan ramah ponsel dengan tata letak adaptif]",
    ],
    stack: {
      frontend: ["React", "Tailwind CSS", "Vite"],
      backend: ["Node.js", "Express.js"],
      database: ["PostgreSQL"],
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
      demo: "https://demo.example.com",
      source: "https://github.com/example/e-commerce",
    },
  },
  {
    slug: "task-management-dashboard",
    name: "[Aplikasi Manajemen Tugas Tim]",
    type: "frontend",
    featured: true,
    summary: "[Dashboard kolaboratif dengan papan kanban interaktif untuk melacak produktivitas kerja tim]",
    role: "[Frontend Developer]",
    period: "[Apr 2024 - Mei 2024]",
    cover: "/assets/images/proyek-2.webp",
    gallery: [
      "/assets/images/proyek-2.webp",
      "/assets/images/proyek-2-a.webp",
    ],
    background: "[Kebutuhan tim developer akan aplikasi pencatatan tugas harian yang intuitif, tanpa distraksi antarmuka yang rumit.]",
    features: [
      "[Papan kanban interaktif (To Do, In Progress, Done)]",
      "[Penyaringan tugas berdasarkan label prioritas dan penanggung jawab]",
      "[Visualisasi ringkas metrik progres proyek]",
    ],
    stack: {
      frontend: ["React", "Tailwind CSS", "Framer Motion"],
      backend: ["REST API"],
      database: ["Local Storage"],
    },
    challenges: [
      {
        problem: "[Interaksi drag-and-drop kartu tugas terasa kaku pada perangkat tablet dan layar sentuh.]",
        solution: "[Mengoptimalkan event touch listener dan memanfaatkan akselerasi GPU pada animasi Framer Motion.]",
      },
    ],
    links: {
      demo: "https://demo.example.com/tasks",
      source: "https://github.com/example/task-manager",
    },
  },
  {
    slug: "restful-api-service",
    name: "[RESTful API Layanan Keuangan]",
    type: "backend",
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
      source: "https://github.com/example/finance-api",
    },
  },
  {
    slug: "company-profile-web",
    name: "[Website Profil Perusahaan Logistik]",
    type: "frontend",
    featured: false,
    summary: "[Website profil perusahaan logistik dengan widget pelacakan nomor resi dan formulir kontak dinamis]",
    role: "[Frontend Developer]",
    period: "[Agt 2024 - Sep 2024]",
    cover: "/assets/images/proyek-4.webp",
    gallery: [
      "/assets/images/proyek-4.webp",
    ],
    background: "[Perusahaan logistik memerlukan portal informasi modern untuk memperkenalkan layanan dan armada kepada mitra korporat.]",
    features: [
      "[Formulir pelacakan nomor resi instan]",
      "[Katalog armada kendaraan dan cakupan wilayah pengiriman]",
      "[Formulir permintaan penawaran harga kerjasama]",
    ],
    stack: {
      frontend: ["React", "Tailwind CSS"],
      backend: ["REST API"],
      database: ["MySQL"],
    },
    challenges: [
      {
        problem: "[Banyaknya gambar armada berukuran besar memperlambat skor performa pada uji Lighthouse.]",
        solution: "[Menerapkan responsive image srcset dan memuat aset di bawah viewport secara lazy.]",
      },
    ],
    links: {
      demo: "https://demo.example.com/logistics",
      source: "",
    },
  },
];
