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
];
