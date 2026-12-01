export const projects = [
  {
    id: 1,
    slug: "landingpage-polines",
    title: {
      id: "Portal & Landing Page Politeknik Negeri Semarang",
      en: "Politeknik Negeri Semarang Portal & Landing Page",
    },
    category: {
      id: "Aplikasi Web",
      en: "Web Application",
    },
    description: {
      id: "Pengembangan ekosistem situs web branding resmi Politeknik Negeri Semarang yang mencakup polines.ac.id, portal jurusan, microcredential, dan web-ppid. Dibangun dengan Laravel, Blade, Tailwind CSS, dan MySQL untuk menyajikan informasi akademik dan layanan institusi secara modern, responsif, dan terintegrasi dengan kecerdasan buatan.",
      en: "An ecosystem of official websites for Politeknik Negeri Semarang, covering polines.ac.id, department portals, microcredential, and web-ppid. Built with Laravel, Blade, Tailwind CSS, and MySQL to deliver academic information and institutional services through responsive websites with integrated AI features.",
    },
    technologies: ["Laravel", "Blade", "Tailwind CSS", "MySQL"],
    image: "/assets/Projects/landing_page/thumbnel.webp",
    gallery: [
      "/assets/Projects/landing_page/3.webp",
      "/assets/Projects/landing_page/4.webp",
      "/assets/Projects/landing_page/5.webp",
    ],
    liveDemo: "https://polines.ac.id",
    featured: true,
    features: {
      id: [
        {
          title: "Menampilkan konten Instagram secara live",
          description: "Integrasi API Instagram untuk menampilkan konten secara langsung di halaman web.",
        },
        {
          title: "Asisten Virtual Kampus",
          description: "Layanan tanya jawab interaktif berbasis Groq API dengan ikon maskot kampus yang dikustomisasi.",
        },
        {
          title: "Penerjemahan Otomatis Multibahasa",
          description: "Konten halaman dan berita diterjemahkan secara otomatis menggunakan Google Gemini API.",
        },
        {
          title: "Aksesibilitas dan Halaman Kustom",
          description: "Mencakup halaman 404 untuk Semua website dan dukungan aksesibilitas pada website polines serta website ppid.",
        },
        {
          title: "Optimasi Routing, Performa, dan SEO",
          description: "Struktur URL bersih tanpa duplikasi index.php, pemuatan aset gambar yang konsisten, dan optimasi kecepatan akses di lingkungan produksi.",
        },
      ],
      en: [
        {
          title: "Displaying Instagram Content Live",
          description: "Integration of the Instagram API to display content live on the website.",
        },
        {
          title: "Virtual Campus Assistant",
          description: "An interactive Q&A service powered by the Groq API, with a custom campus mascot icon.",
        },
        {
          title: "Automatic Multilingual Translation",
          description: "Page and news content is translated automatically using the Google Gemini API.",
        },
        {
          title: "Accessibility and Custom Pages",
          description: "including a 404 page for all websites and accessibility support on the Polines website as well as the PPID website.",
        },
        {
          title: "Routing, Performance, and SEO",
          description: "Clean URLs without duplicate index.php paths, consistent loading of image assets, and faster access in the cPanel production environment.",
        },
      ],
    },
  },
  // Data dummy (id 2-6): hapus sebelum publikasi.
  {
    id: 2,
    slug: "dummy-iot-monitoring",
    title: {
      id: "Monitoring Suhu & Kelembapan Ruangan",
      en: "Room Temperature & Humidity Monitoring",
    },
    category: {
      id: "Dummy · IoT",
      en: "Dummy · IoT",
    },
    description: {
      id: "Data dummy. Sistem pemantauan suhu dan kelembapan ruangan secara real-time dengan sensor dan dashboard web.",
      en: "Dummy data. Real-time room temperature and humidity monitoring using sensors and a web dashboard.",
    },
    technologies: ["ESP32", "MQTT", "Laravel", "MySQL"],
    image: "/assets/Projects/dummy/iot-monitoring.svg",
    gallery: ["/assets/Projects/dummy/iot-monitoring.svg"],
    features: {
      id: [
        { title: "Grafik real-time", description: "Pembacaan sensor tampil langsung di dashboard." },
        { title: "Notifikasi ambang batas", description: "Peringatan dikirim saat nilai melewati batas." },
      ],
      en: [
        { title: "Real-time charts", description: "Sensor readings appear live on the dashboard." },
        { title: "Threshold alerts", description: "Alerts are sent when a value exceeds its limit." },
      ],
    },
  },
  {
    id: 3,
    slug: "dummy-inventory",
    title: {
      id: "Sistem Inventaris Laboratorium",
      en: "Laboratory Inventory System",
    },
    category: {
      id: "Dummy · Aplikasi Web",
      en: "Dummy · Web Application",
    },
    description: {
      id: "Data dummy. Aplikasi pencatatan barang, peminjaman, dan pengembalian alat laboratorium.",
      en: "Dummy data. An application for tracking laboratory equipment, loans, and returns.",
    },
    technologies: ["Laravel", "Livewire", "Tailwind CSS", "MySQL"],
    image: "/assets/Projects/dummy/inventory.svg",
    gallery: ["/assets/Projects/dummy/inventory.svg"],
    features: {
      id: [
        { title: "Pencatatan QR", description: "Setiap alat dipindai lewat kode QR." },
        { title: "Riwayat peminjaman", description: "Status peminjaman tercatat per pengguna." },
      ],
      en: [
        { title: "QR tracking", description: "Each item is scanned through a QR code." },
        { title: "Loan history", description: "Loan status is recorded per user." },
      ],
    },
  },
  {
    id: 4,
    slug: "dummy-face-attendance",
    title: {
      id: "Presensi Pengenalan Wajah",
      en: "Face Recognition Attendance",
    },
    category: {
      id: "Dummy · Kecerdasan Buatan",
      en: "Dummy · Artificial Intelligence",
    },
    description: {
      id: "Data dummy. Sistem presensi otomatis berbasis pengenalan wajah melalui kamera.",
      en: "Dummy data. An automated attendance system based on camera face recognition.",
    },
    technologies: ["Python", "OpenCV", "TensorFlow", "Flask"],
    image: "/assets/Projects/dummy/face-attendance.svg",
    gallery: ["/assets/Projects/dummy/face-attendance.svg"],
    features: {
      id: [
        { title: "Deteksi wajah", description: "Wajah dikenali langsung dari kamera." },
        { title: "Rekap kehadiran", description: "Laporan kehadiran dapat diunduh." },
      ],
      en: [
        { title: "Face detection", description: "Faces are recognized directly from the camera." },
        { title: "Attendance recap", description: "Attendance reports can be downloaded." },
      ],
    },
  },
  {
    id: 5,
    slug: "dummy-e-learning",
    title: {
      id: "Platform Kursus Daring",
      en: "Online Course Platform",
    },
    category: {
      id: "Dummy · Aplikasi Web",
      en: "Dummy · Web Application",
    },
    description: {
      id: "Data dummy. Platform belajar daring dengan materi, kuis, dan pelacakan progres.",
      en: "Dummy data. An online learning platform with lessons, quizzes, and progress tracking.",
    },
    technologies: ["React", "Node.js", "Express", "PostgreSQL"],
    image: "/assets/Projects/dummy/e-learning.svg",
    gallery: ["/assets/Projects/dummy/e-learning.svg"],
    features: {
      id: [
        { title: "Kuis interaktif", description: "Nilai keluar segera setelah kuis selesai." },
        { title: "Pelacakan progres", description: "Progres materi tersimpan per peserta." },
      ],
      en: [
        { title: "Interactive quizzes", description: "Scores appear as soon as a quiz ends." },
        { title: "Progress tracking", description: "Lesson progress is saved per learner." },
      ],
    },
  },
  {
    id: 6,
    slug: "dummy-finance-dashboard",
    title: {
      id: "Dashboard Keuangan Pribadi",
      en: "Personal Finance Dashboard",
    },
    category: {
      id: "Dummy · Dashboard",
      en: "Dummy · Dashboard",
    },
    description: {
      id: "Data dummy. Dashboard untuk mencatat pemasukan, pengeluaran, dan anggaran bulanan.",
      en: "Dummy data. A dashboard for recording income, expenses, and monthly budgets.",
    },
    technologies: ["React", "Tailwind CSS", "Laravel", "MySQL"],
    image: "/assets/Projects/dummy/finance-dashboard.svg",
    gallery: ["/assets/Projects/dummy/finance-dashboard.svg"],
    features: {
      id: [
        { title: "Ringkasan bulanan", description: "Pemasukan dan pengeluaran dirangkum per bulan." },
        { title: "Anggaran kategori", description: "Batas belanja diatur untuk tiap kategori." },
      ],
      en: [
        { title: "Monthly summary", description: "Income and expenses are summarized by month." },
        { title: "Category budgets", description: "Spending limits are set for each category." },
      ],
    },
  },
];
