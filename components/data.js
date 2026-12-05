// ✏️ Semua isi portofolio diedit di file ini.
// Teks dua bahasa ditulis { id: "...", en: "..." }.

export const site = {
  name: "Monica Putri Lestari Panjaitan",
  short: "Lestari",
  handle: "@lestariiipjtan",
  photo: "/images/lestari.jpg",
  avatar: "/images/avatar.jpg",
  location: "Toba, Sumatera Utara",
  status: { id: "Terbuka untuk magang", en: "Open to work" },
  // Teks status yang berganti otomatis di bawah nama
  statuses: {
    en: ["Open to Internship Opportunities", "Ready to Learn & Grow", "Passionate About Technology", "Eager to Gain Experience", "Ready for New Challenges"],
    id: ["Terbuka untuk Kesempatan Magang", "Siap Belajar & Berkembang", "Bersemangat di Dunia Teknologi", "Ingin Menambah Pengalaman", "Siap Menghadapi Tantangan Baru"],
  },
  role: { id: "Teknologi Informasi · IT Del", en: "Information Technology · IT Del" },
  headline: "Full-Stack Developer · UI/UX Designer · Software Quality Assurance",
  email: "monikaapanjaitan07@gmail.com",
  whatsapp: "6281717377269",
  chatText: "Halo Lestari, aku lihat portofoliomu dan mau ngobrol!",
  music: "/music/bye-ariana.mp3", // lagu latar, langsung diputar saat web dibuka
  cv: "/cv-monica-putri-lestari-panjaitan.pdf", // file CV di folder public (kosongkan "" untuk menyembunyikan tombol)
};

export const socials = [
  { key: "email", label: "Email", value: "monikaapanjaitan07@gmail.com", href: "mailto:monikaapanjaitan07@gmail.com" },
  { key: "whatsapp", label: "WhatsApp", value: "0817 1737 7269", href: "https://wa.me/6281717377269" },
  { key: "linkedin", label: "LinkedIn", value: "Monica Putri Lestari Panjaitan", href: "https://www.linkedin.com/in/monica-putri-lestari-panjaitan-b600b7372" },
  { key: "instagram", label: "Instagram", value: "@lestariiipjtan", href: "https://instagram.com/lestariiipjtan" },
  { key: "github", label: "GitHub", value: "MonicaPanjaitan07", href: "https://github.com/MonicaPanjaitan07" },
  { key: "tiktok", label: "TikTok", value: "@sleepybutterfly7", href: "https://www.tiktok.com/@sleepybutterfly7" },
];

export const ui = {
  id: {
    nav: { home: "Beranda", about: "Tentang", achievements: "Pencapaian", projects: "Proyek", dashboard: "Dashboard", contact: "Kontak" },
    dash: {
      sub: "Statistik pengunjung portofolio ini dan aktivitas GitHub-ku, diperbarui otomatis.",
      visitors: "Analitik Pengunjung", visitorsSub: "Siapa saja yang mampir ke portofolio ini.",
      views: "Tayangan halaman", uniq: "Pengunjung", countries: "Negara", topDevice: "Perangkat terbanyak", topSource: "Sumber terbanyak",
      device: { Desktop: "Komputer", Mobile: "HP", Tablet: "Tablet" },
      trend: "Tren kunjungan", days30: "30 hari", allTime: "Semua",
      topCountries: "Negara teratas", topCities: "Kota teratas",
      notReady: "Analitik pengunjung belum aktif",
      notReadyText: "Sambungkan Upstash Redis di Vercel (lihat README) supaya angka pengunjung mulai tercatat. Pesan ini hanya terlihat di localhost.",
      ghSub: "Aktivitas coding-ku di GitHub.", ghError: "Data GitHub belum bisa dimuat. Coba lagi nanti.",
      contribYear: "Kontribusi (1 tahun)", repos: "Repositori", stars: "Bintang", followers: "Pengikut",
      contribTitle: "Kontribusi setahun terakhir", contribs: "kontribusi", less: "Sedikit", more: "Banyak",
      languages: "Bahasa yang sering dipakai", recent: "Repositori terbaru", updated: "diperbarui",
    },
    hi: "Halo, aku Monica",
    intro: "Mahasiswa Teknologi Informasi di Institut Teknologi Del yang fokus di Full-Stack Development, UI/UX Design, dan Software Quality Assurance. Lewat proyek tim, pelatihan, dan kompetisi, aku memadukan desain dan kemampuan teknis untuk membuat solusi digital yang mudah dipakai. Saat ini sedang mencari kesempatan magang.",
    contactMe: "Hubungi aku",
    skills: "Keahlian", skillsSub: "Teknologi dan alat yang aku gunakan.",
    all: "Semua",
    latest: "Pencapaian terbaru", latestSub: "Sertifikat dan penghargaan yang paling baru.",
    seeAll: "Lihat semua",
    aboutSub: "Perkenalan singkat tentang aku.",
    regards: "Salam hangat,",
    education: "Pendidikan", educationSub: "Perjalanan sekolahku.",
    experience: "Pengalaman", experienceSub: "Organisasi dan kepanitiaan.",
    achSub: "Kumpulan sertifikat, penghargaan, dan pelatihan yang aku ikuti.",
    tabs: { official: "Sertifikat resmi", course: "Kursus & pelatihan" },
    tabNote: { official: "Sertifikasi, kompetisi, dan kepanitiaan.", course: "Sertifikat keikutsertaan dari mini course dan bootcamp — bukan sertifikasi resmi." },
    languages: "Bahasa", languagesSub: "Bahasa yang aku kuasai.",
    interests: "Minat lain",
   
    search: "Cari sertifikat...", total: "Total", empty: "Tidak ada yang cocok.",
    issued: "Diterbitkan", validUntil: "Berlaku sampai", credential: "ID kredensial", openPdf: "Buka PDF", verify: "Verifikasi",
    projSub: "Proyek yang pernah aku kerjakan, sebagian besar bersama tim.",
    details: "Lihat detail", overview: "Tentang proyek", features: "Fitur utama", screens: "Tampilan aplikasi", team: "Anggota kelompok", role: "Peran", demo: "Demo", code: "Kode", visit: "Kunjungi web", live: "Live", livePreview: "Coba langsung", liveSub: "Ini web aslinya yang sedang online — bisa langsung dicoba di sini.", openTab: "Buka di tab baru",
    contactSub: "Yuk terhubung. Pilih cara yang paling nyaman buat kamu.", findMe: "Temukan aku di",
    hub: {
      badge: "Terbuka untuk magang", title: "Lagi cari tempat magang & proyek seru",
      text: "Kalau kamu punya proyek web, butuh desain UI/UX, atau lagi buka lowongan magang, aku senang banget diajak ngobrol.",
      where: "Toba, Sumatera Utara", awake: "lagi online", asleep: "lagi istirahat", toRoom: "Masuk Ruang Sapa",
      langs: "Bahasa Indonesia & English",
    },
    sapa: {
      title: "Ruang Sapa", sub: "Ngobrol langsung sama aku di sini. Pesanmu tersimpan, dan balasanku nanti muncul di ruang ini juga.",
      private: "Privat", topicsTitle: "Topik obrolan",
      notes: ["Cuma kamu dan aku yang bisa baca obrolan ini.", "Tersimpan di browser ini, jadi kamu bisa balik lagi buat lihat balasanku.", "Biasanya aku balas dalam beberapa jam."],
      count: "{n} pesan sudah mampir ke sini",
      online: "online · biasanya balas dalam beberapa jam", away: "lagi istirahat · balasnya besok pagi ya",
      today: "Hari ini", yesterday: "Kemarin",
      hello: "Haii, selamat datang di Ruang Sapa!", ask: "Mau ngobrolin apa nih? Pilih topiknya dulu ya.",
      received: "Pesanmu udah sampai ke aku. Balasanku nanti muncul di sini, jadi mampir lagi ya!",
      welcomeBack: "Hai lagi, {name}! Seneng kamu balik.",
      namePh: "Nama kamu", msgPh: "Tulis pesan...", send: "Kirim", read: "Dibaca", sent: "Terkirim",
      err: "Pesannya gagal terkirim. Coba lagi ya, atau lewat WhatsApp aja.", limit: "Pelan-pelan ya, coba lagi sebentar lagi.",
      off: "Ruang Sapa lagi istirahat sebentar. Sementara itu, hubungi aku lewat WhatsApp atau email ya.",
      change: "Ganti topik", or: "atau", viaWa: "WhatsApp",
      topics: [
        { key: "project", label: "Ajak kerja sama proyek", short: "Proyek", desc: "Website, desain UI/UX, atau testing", reply: "Asik! Ceritain sedikit proyeknya ya: mau bikin apa, untuk siapa, dan kira-kira kapan targetnya.", quick: ["Aku butuh website untuk usahaku", "Bisa bantu desain UI/UX?"] },
        { key: "intern", label: "Tawaran magang", short: "Magang", desc: "Lowongan atau kesempatan kerja", reply: "Wah, makasih banyak! Boleh sebutin nama perusahaan, posisinya, dan cara aku bisa daftar ya.", quick: ["Kami lagi buka magang Web Developer", "Boleh minta CV kamu?"] },
        { key: "hi", label: "Cuma mau say hi", short: "Say hi", desc: "Nyapa, kenalan, atau kasih semangat", reply: "Haii juga! Seneng banget kamu nyapa. Tulis aja apa pun yang mau kamu bilang.", quick: ["Haii, salam kenal!", "Portofolionya keren!"] },
        { key: "ask", label: "Mau tanya-tanya", short: "Tanya", desc: "Soal proyek, kuliah, atau sertifikat", reply: "Boleh banget, tanya aja! Soal proyek, kuliah, atau sertifikat juga boleh.", quick: ["Gimana cara bikin AntreKita?", "Belajar Next.js dari mana?"] },
      ],
    },
    yourName: "Nama kamu", yourMsg: "Pesan", viaWa: "Kirim via WhatsApp", viaMail: "Kirim via Email",
    copy: "Salin", copied: "Tersalin",
    layoutLabel: "Ganti posisi navigasi", layoutTop: "Navigasi di atas", layoutSide: "Navigasi di samping",
    close: "Tutup", menu: "Menu", lang: "Bahasa", theme: { light: "Terang", dark: "Gelap", nature: "Alam" },
    music: "Musik latar", chat: "Chat lewat WhatsApp",
    rights: "Hak cipta dilindungi.",
  },
  en: {
    nav: { home: "Home", about: "About", achievements: "Achievements", projects: "Projects", dashboard: "Dashboard", contact: "Contact" },
    dash: {
      sub: "Visitor statistics for this portfolio and my GitHub activity, updated automatically.",
      visitors: "Visitor Analytics", visitorsSub: "Who's been stopping by this portfolio.",
      views: "Page views", uniq: "Visitors", countries: "Countries", topDevice: "Top device", topSource: "Top source",
      device: { Desktop: "Computer", Mobile: "Mobile", Tablet: "Tablet" },
      trend: "Traffic trend", days30: "30 days", allTime: "All time",
      topCountries: "Top countries", topCities: "Top cities",
      notReady: "Visitor analytics isn't active yet",
      notReadyText: "Connect Upstash Redis in Vercel (see README) so visits start being counted. This message only shows on localhost.",
      ghSub: "My coding activity on GitHub.", ghError: "Couldn't load GitHub data right now. Please try again later.",
      contribYear: "Contributions (1 year)", repos: "Repositories", stars: "Stars", followers: "Followers",
      contribTitle: "Contributions in the last year", contribs: "contributions", less: "Less", more: "More",
      languages: "Most used languages", recent: "Recent repositories", updated: "updated",
    },
    hi: "Hi, I'm Monica",
    intro: "Information Technology student at Del Institute of Technology focused on Full-Stack Development, UI/UX Design and Software Quality Assurance. Through team projects, training programs and competitions, I combine design and technical skills to build digital solutions that are easy to use. Currently looking for an internship.",
    contactMe: "Contact me",
    skills: "Skills", skillsSub: "Technologies and tools I work with.",
    all: "All",
    latest: "Latest achievements", latestSub: "My most recent certificates and awards.",
    seeAll: "See all",
    aboutSub: "A short introduction to who I am.",
    regards: "Best regards,",
    education: "Education", educationSub: "My school journey.",
    experience: "Experience", experienceSub: "Organizations and committees.",
    achSub: "A collection of certificates, awards and trainings I've completed.",
    tabs: { official: "Official certificates", course: "Courses & training" },
    tabNote: { official: "Certifications, competitions and committees.", course: "Participation certificates from mini courses and bootcamps — not official certifications." },
    languages: "Languages", languagesSub: "Languages I speak.",
    interests: "Other interests",
   
    search: "Search certificates...", total: "Total", empty: "Nothing matches.",
    issued: "Issued", validUntil: "Valid until", credential: "Credential ID", openPdf: "Open PDF", verify: "Verify",
    projSub: "Projects I've worked on, mostly as part of a team.",
    details: "View details", overview: "About the project", features: "Key features", screens: "App screens", team: "Team members", role: "Role", demo: "Demo", code: "Code", visit: "Visit site", live: "Live", livePreview: "Try it live", liveSub: "This is the real, deployed site — you can try it right here.", openTab: "Open in new tab",
    contactSub: "Let's get in touch. Pick whichever way feels easiest for you.", findMe: "Find me on",
    hub: {
      badge: "Open to internships", title: "Looking for an internship & fun projects",
      text: "If you have a web project, need UI/UX design, or have an internship opening, I'd love to talk.",
      where: "Toba, North Sumatra", awake: "online", asleep: "resting", toRoom: "Enter the Hello Room",
      langs: "Indonesian & English",
    },
    sapa: {
      title: "Hello Room", sub: "Chat with me right here. Your messages are saved, and my replies will show up in this room too.",
      private: "Private", topicsTitle: "Topics",
      notes: ["Only you and I can read this conversation.", "Saved in this browser, so you can come back to see my reply.", "I usually reply within a few hours."],
      count: "{n} messages have dropped by",
      online: "online · usually replies within a few hours", away: "resting · I'll reply tomorrow morning",
      today: "Today", yesterday: "Yesterday",
      hello: "Hi, welcome to the Hello Room!", ask: "What would you like to talk about? Pick a topic first.",
      received: "Your message reached me. My reply will show up here, so come back soon!",
      welcomeBack: "Hi again, {name}! Glad you're back.",
      namePh: "Your name", msgPh: "Write a message...", send: "Send", read: "Read", sent: "Sent",
      err: "Your message didn't go through. Try again, or use WhatsApp.", limit: "Slow down a little, try again in a bit.",
      off: "The Hello Room is taking a short break. Meanwhile, reach me on WhatsApp or email.",
      change: "Change topic", or: "or", viaWa: "WhatsApp",
      topics: [
        { key: "project", label: "Work on a project", short: "Project", desc: "Websites, UI/UX design, or testing", reply: "Awesome! Tell me a bit about it: what you want to build, who it's for, and your rough deadline.", quick: ["I need a website for my business", "Can you help with UI/UX design?"] },
        { key: "intern", label: "Internship offer", short: "Internship", desc: "Openings or job opportunities", reply: "Wow, thank you! Could you share the company name, the role, and how I can apply?", quick: ["We're hiring a Web Developer intern", "Could I see your CV?"] },
        { key: "hi", label: "Just saying hi", short: "Say hi", desc: "Say hello or cheer me on", reply: "Hi there! Really happy you said hello. Write anything you like.", quick: ["Hi, nice to meet you!", "Love your portfolio!"] },
        { key: "ask", label: "Ask me something", short: "Ask", desc: "About projects, college, or certificates", reply: "Sure, ask away! Projects, college, or certificates are all fine.", quick: ["How did you build AntreKita?", "Where did you learn Next.js?"] },
      ],
    },
    yourName: "Your name", yourMsg: "Message", viaWa: "Send via WhatsApp", viaMail: "Send via Email",
    copy: "Copy", copied: "Copied",
    layoutLabel: "Switch navigation position", layoutTop: "Navigation on top", layoutSide: "Navigation on the side",
    close: "Close", menu: "Menu", lang: "Language", theme: { light: "Light", dark: "Dark", nature: "Nature" },
    music: "Background music", chat: "Chat on WhatsApp",
    rights: "All rights reserved.",
  },
};

export const about = {
  id: [
    "Halo! Aku Monica Putri Lestari Panjaitan, biasa dipanggil Lestari. Aku berasal dari Silaen, Toba, dan sekarang kuliah Teknologi Informasi di Institut Teknologi Del (2024 – 2027).",
    "Di luar ngoding, aku hampir selalu ditemani lagu-lagu barat, dari NIKI, Taylor Swift, sampai LANY. Tempat impianku itu Swiss: rebahan di rumput hijaunya sambil memandangi gunung, tanpa mikirin deadline. Jadi untuk sekarang, aku lagi kerja keras dan nabung dulu, biar suatu hari bisa benar-benar sampai ke sana.",
    "Soal bikin aplikasi, bagian yang paling aku suka itu desainnya. Biasanya aku mulai dari corat-coret di Figma dulu, baru lanjut ngoding pakai Laravel atau Next.js, terus aku tes pakai Katalon biar nggak ada yang error pas dipakai orang.",
    "Proyek yang udah aku kerjain: Web Firman Taylor buat pesan jahitan online, aplikasi Pardede Catering buat pesan katering, AntreKita buat booking ruang diskusi di perpus kampus (yang ini aku bikin sendiri, ada asisten AI-nya juga!), sama InvoiceGuard, robot UiPath yang bantu ngecek invoice.",
    "Aku juga udah nyelesain sertifikasi AWS Certified Cloud Practitioner, Oracle AI Database, dan Oracle Cloud AI Foundations, plus tiga kelas Dicoding: Python, Cloud & Gen AI di AWS, dan Spec-Driven Development dengan Kiro. Pernah dapet juara 5 di Pixelnoid Dev Weekend, dan beberapa kali ikut jadi panitia acara kampus.",
    "Sekarang aku lagi cari tempat magang buat belajar dari proyek beneran, sambil pelan-pelan nabung buat tiket ke Swiss.",
  ],
  en: [
    "Hi! I'm Monica Putri Lestari Panjaitan — most people call me Lestari. I'm from Silaen, Toba, and I'm studying Information Technology at Del Institute of Technology (2024 – 2027).",
    "Outside of code, there's almost always music playing, from NIKI and Taylor Swift to LANY. My dream place is Switzerland: lying on the green grass, looking at the mountains, and not thinking about deadlines for a while. So for now, I'm working hard and saving up, so one day I can actually be there.",
    "When it comes to building apps, design is my favorite part. I usually start by sketching in Figma, then code it with Laravel or Next.js, and test it with Katalon so nothing breaks when people actually use it.",
    "Some projects I've worked on: Web Firman Taylor for ordering tailoring online, the Pardede Catering app for ordering catering, AntreKita for booking discussion rooms at my campus library (built this one solo, with an AI assistant too!), and InvoiceGuard, a UiPath robot that helps check invoices.",
    "I've also finished the AWS Certified Cloud Practitioner, Oracle AI Database, and Oracle Cloud AI Foundations certifications, plus three Dicoding classes: Python, Cloud & Gen AI on AWS, and Spec-Driven Development with Kiro. I placed 5th at Pixelnoid Dev Weekend, and I've joined the committee for a few campus events.",
    "Right now I'm looking for an internship where I can learn from real projects, while slowly saving up for that ticket to Switzerland.",
  ],
};

export const languages = [
  { name: { id: "Bahasa Indonesia", en: "Indonesian" }, level: { id: "Bahasa ibu", en: "Native" }, pct: 100 },
  { name: { id: "Bahasa Inggris", en: "English" }, level: { id: "Menengah", en: "Intermediate" }, pct: 60 },
];

// logo: taruh gambar di public/logos. years: isi tahunnya, mis. "2024 – sekarang".
export const education = [
  {
    school: "Institut Teknologi Del",
    detail: { id: "Teknologi Informasi", en: "Information Technology" },
    place: "Laguboti, Toba",
    years: "2024 – 2027",
    logo: "/logos/itdel.png",
  },
  {
    school: "SMA Negeri 1 Silaen",
    detail: { id: "Jurusan IPA", en: "Science Program (IPA)" },
    place: "Silaen, Toba",
    years: "2021 – 2024",
    logo: "/logos/sman1-silaen.png",
  },
];

export const experience = [
  {
    title: { id: "Panitia Dokumentasi Kaderisasi Mahasiswa Baru Angkatan 2026", en: "Documentation Committee, Freshmen Cadre Program (Class of 2026)" },
    org: "Institut Teknologi Del",
    when: { id: "Okt 2026", en: "Oct 2026" },
    logo: "/logos/itdel.png",
    text: {
      id: "Bertugas di divisi dokumentasi, mengabadikan kegiatan kaderisasi mahasiswa baru angkatan 2026 lewat foto dan video.",
      en: "Served in the documentation division, capturing the Class of 2026 freshmen cadre program in photos and videos.",
    },
  },
  {
    title: { id: "Panitia Dekorasi Wisuda & Inaugurasi (Dies Natalis) 2026", en: "Decoration Committee, Graduation & Inauguration (Dies Natalis) 2026" },
    org: "Institut Teknologi Del",
    when: { id: "2026", en: "2026" },
    logo: "/logos/itdel.png",
    text: {
      id: "Ikut menyiapkan dekorasi untuk acara wisuda dan inaugurasi Dies Natalis IT Del.",
      en: "Helped prepare the decorations for IT Del's graduation and Dies Natalis inauguration events.",
    },
  },
  {
    title: { id: "Panitia Bebras Challenge 2025", en: "Committee Member, Bebras Challenge 2025" },
    org: "Biro Bebras · Institut Teknologi Del",
    when: { id: "Nov 2025", en: "Nov 2025" },
    logo: "/logos/itdel.png",
    text: {
      id: "Ikut menyiapkan dan menjalankan Bebras Challenge, tantangan berpikir komputasional untuk siswa sekolah.",
      en: "Helped prepare and run the Bebras Challenge, a computational-thinking challenge for school students.",
    },
  },
];

// Sertifikat: gambar & PDF di public/certificates
// kind: "official" = sertifikat resmi, "course" = mini course / bootcamp (tab terpisah)
export const achievements = [
  {
    key: "dicoding-python", kind: "official", type: "cert",
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    code: "2VX3V5O64PYQ",
    tags: ["Python", "Programming"],
    date: { id: "2 Desember 2026", en: "December 2, 2026" },
    valid: { id: "2 Desember 2029", en: "December 2, 2029" },
    img: "/certificates/dicoding-python.jpg", pdf: "/certificates/dicoding-python.pdf",
    verify: "https://www.dicoding.com/certificates/2VX3V5O64PYQ",
    hotspot: [68.8, 65.9, 22, 17.8], // QR + link verifikasi di gambar
  },
  {
    key: "aws", kind: "official", type: "cert",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    code: "f6652e6f1b68412cb9afde4c54251fc7",
    tags: ["AWS", "Cloud"],
    date: { id: "14 November 2026", en: "November 14, 2026" },
    valid: { id: "14 November 2029", en: "November 14, 2029" },
    img: "/certificates/aws.jpg", pdf: "/certificates/aws.pdf",
    verify: "https://aws.amazon.com/verification",
    hotspot: [26.5, 72.8, 39, 5.6], // posisi tulisan link di gambar (kiri, atas, lebar, tinggi dalam %)
  },
  {
    key: "dicoding-kiro", kind: "official", type: "cert",
    title: "Spec-Driven Development dengan Kiro",
    issuer: "Dicoding Indonesia",
    code: "KEXLM29RRZG2",
    tags: ["Kiro", "Spec-Driven Development", "AI-assisted Development"],
    date: { id: "30 November 2026", en: "November 30, 2026" },
    valid: { id: "30 November 2029", en: "November 30, 2029" },
    img: "/certificates/dicoding-kiro.jpg", pdf: "/certificates/dicoding-kiro.pdf",
    verify: "https://www.dicoding.com/certificates/KEXLM29RRZG2",
    hotspot: [68.8, 65.9, 22, 17.8], // QR + link verifikasi di gambar
  },
  {
    key: "oracle-oci-ai", kind: "official", type: "cert",
    title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    issuer: "Oracle University",
    code: "331698388OCI26AICFA",
    tags: ["Oracle", "OCI", "AI", "Cloud"],
    date: { id: "14 November 2026", en: "November 14, 2026" },
    valid: { id: "14 November 2028", en: "November 14, 2028" },
    img: "/certificates/oracle-oci-ai.jpg", pdf: "/certificates/oracle-oci-ai.pdf",
    verify: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=0700418c6911fca28fccb3238ff877e414c2907d8dded26b2f057c7e902ca8b6",
    hotspot: [80.2, 59.6, 9.4, 14.2], // QR "scan to verify" di gambar
  },
  {
    key: "dicoding-aws-genai", kind: "official", type: "cert",
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding Indonesia",
    code: "JLX1K5D2JP72",
    tags: ["AWS", "Cloud", "Gen AI"],
    date: { id: "30 November 2026", en: "November 30, 2026" },
    valid: { id: "30 November 2029", en: "November 30, 2029" },
    img: "/certificates/dicoding-aws-genai.jpg", pdf: "/certificates/dicoding-aws-genai.pdf",
    verify: "https://www.dicoding.com/certificates/JLX1K5D2JP72",
    hotspot: [68.8, 65.9, 22, 17.8], // QR + link verifikasi di gambar
  },
  {
    key: "oracle", kind: "official", type: "cert",
    title: "Oracle AI Database Certified Foundations Associate",
    issuer: "Oracle University",
    code: "331698388OCI26DCFA",
    tags: ["Oracle", "Database", "AI"],
    date: { id: "17 September 2026", en: "September 17, 2026" },
    valid: { id: "17 September 2028", en: "September 17, 2028" },
    img: "/certificates/oracle.jpg", pdf: "/certificates/oracle.pdf",
  },
  {
    key: "pixelnoid", kind: "official", type: "competition",
    title: { id: "Juara 5 — Pixelnoid Dev Weekend Season 2", en: "5th Place — Pixelnoid Dev Weekend Season 2" },
    issuer: "PixelNoid Digi Academy",
    code: "Mini Competition",
    tags: ["Machine Learning", "Laravel"],
    date: { id: "11–12 Juli 2026", en: "July 11–12, 2026" },
    img: "/certificates/pixelnoid.jpg", pdf: "/certificates/pixelnoid.pdf",
  },
  {
    key: "bebras", kind: "official", type: "committee",
    title: { id: "Panitia Bebras Challenge 2025", en: "Committee Member, Bebras Challenge 2025" },
    issuer: "Bebras Indonesia × IT Del",
    code: "002/ITDEL/BC/XI/2026",
    tags: ["Bebras", "Computational Thinking"],
    date: { id: "15 November 2025", en: "November 15, 2025" },
    img: "/certificates/bebras.jpg", pdf: "/certificates/bebras.pdf",
  },
  {
    key: "dibimbing", kind: "course", type: "bootcamp",
    title: "Data Engineer Bootcamp (DSF 53.0)",
    issuer: "Dibimbing",
    code: { id: "Bootcamp 5 hari", en: "5-day bootcamp" },
    tags: ["Data Engineering"],
    date: { id: "13–17 Juli 2026", en: "July 13–17, 2026" },
    img: "/certificates/dibimbing-data-engineer.jpg", pdf: "/certificates/dibimbing-data-engineer.pdf",
  },
  {
    key: "rework-cyber", kind: "course", type: "mini",
    title: "Cyber Security Fundamentals",
    issuer: "ReWork Academy",
    code: { id: "Mini course 2 hari", en: "2-day mini course" },
    tags: ["Cyber Security"],
    date: { id: "4–5 Juli 2026", en: "July 4–5, 2026" },
    img: "/certificates/rework-cyber-security.jpg", pdf: "/certificates/rework-cyber-security.pdf",
  },
  {
    key: "rework-ai", kind: "course", type: "mini",
    title: "AI-Engineering Fundamentals",
    issuer: "ReWork Academy",
    code: { id: "Mini course 2 hari", en: "2-day mini course" },
    tags: ["AI Engineering"],
    date: { id: "4–5 Juli 2026", en: "July 4–5, 2026" },
    img: "/certificates/rework-ai-engineering.jpg", pdf: "/certificates/rework-ai-engineering.pdf",
  },
];

export const achievementTypes = {
  cert: { id: "Sertifikasi", en: "Certification" },
  competition: { id: "Kompetisi", en: "Competition" },
  committee: { id: "Kepanitiaan", en: "Committee" },
  bootcamp: { id: "Bootcamp", en: "Bootcamp" },
  mini: { id: "Mini course", en: "Mini course" },
};

// Sesuai CV. icon: nama ikon dari devicon.dev. Kalau tidak ada, pakai lucide (nama ikon lucide.dev) + color.
export const skillGroups = {
  web: "Web Development", data: { id: "Data & Database", en: "Data & Databases" }, design: "Design", auto: { id: "Otomasi & AI", en: "Automation & AI" }, tools: "Tools",
  testing: "Software Testing",
  soft: { id: "Soft skill", en: "Soft skills" },
};
export const skills = [
  { name: "Laravel", group: "web", icon: "laravel/laravel-original" },
  { name: "PHP", group: "web", icon: "php/php-original" },
  { name: "HTML", group: "web", icon: "html5/html5-original" },
  { name: "CSS", group: "web", icon: "css3/css3-original" },
  { name: "JavaScript", group: "web", icon: "javascript/javascript-original" },
  { name: "Next.js", group: "web", icon: "nextjs/nextjs-original" },
  { name: "React", group: "web", icon: "react/react-original" },
  { name: "TypeScript", group: "web", icon: "typescript/typescript-original" },
  { name: "Tailwind CSS", group: "web", icon: "tailwindcss/tailwindcss-original" },
  { name: "Python", group: "data", icon: "python/python-original" },
  { name: "MySQL", group: "data", icon: "mysql/mysql-original" },
  { name: "PostgreSQL", group: "data", icon: "postgresql/postgresql-original" },
  { name: "Oracle Database", group: "data", icon: "oracle/oracle-original" },
  { name: "Database Design", group: "data", icon: "", lucide: "Database", color: "#0ea5e9" },
  { name: { id: "Dasar Data Engineering", en: "Data Engineering fundamentals" }, group: "data", icon: "", lucide: "Workflow", color: "#f59e0b" },
  { name: "UI/UX Design", group: "design", icon: "", lucide: "PenTool", color: "#ec4899" },
  { name: "Prototyping", group: "design", icon: "", lucide: "MousePointerClick", color: "#8b5cf6" },
  { name: "Figma", group: "design", icon: "figma/figma-original" },
  { name: "UiPath (RPA)", group: "auto", icon: "", lucide: "Bot", color: "#fa4616" },
  { name: "Google Gemini AI", group: "auto", icon: "", lucide: "Sparkles", color: "#4285f4" },
  { name: "Regex", group: "auto", icon: "", lucide: "Regex", color: "#64748b" },
  { name: "Git", group: "tools", icon: "git/git-original" },
  { name: "GitHub", group: "tools", icon: "github/github-original" },
  { name: "Visual Studio Code", group: "tools", icon: "vscode/vscode-original" },
  { name: "Vercel", group: "tools", icon: "vercel/vercel-original", invert: true },
  { name: "Katalon Studio", group: "testing", icon: "", lucide: "Bug", color: "#22a06b" },
  { name: { id: "Postman (uji API)", en: "Postman (API testing)" }, group: "testing", icon: "postman/postman-original" },
  { name: { id: "Komunikasi", en: "Communication" }, group: "soft", icon: "", lucide: "MessagesSquare", color: "#10b981" },
  { name: { id: "Kerja tim", en: "Teamwork" }, group: "soft", icon: "", lucide: "Users", color: "#6366f1" },
];
export const interests = [
  { id: "Analisis Data", en: "Data Analysis" }, "Machine Learning", "Cyber Security", "Cloud (AWS)",
];

// Proyek. image = gambar sampul kartu. screens = tampilan UI (kind: "phone" atau "web"). team = foto anggota kelompok.
// Semua gambar ada di public/projects.
export const projects = [
  {
    key: "antrekita",
    title: "AntreKita",
    label: { id: "Proyek pribadi · 2026", en: "Personal project · 2026" },
    role: "Full-stack Developer",
    short: {
      id: "Sistem reservasi ruang diskusi Perpustakaan IT Del berbasis web, lengkap dengan asisten AI (Google Gemini) untuk booking.",
      en: "A web reservation system for IT Del Library's discussion rooms, with an AI assistant (Google Gemini) for booking.",
    },
    text: {
      id: [
        "AntreKita (Book Easily, Manage Digitally) adalah sistem reservasi ruang diskusi Perpustakaan Institut Teknologi Del. Mahasiswa bisa mengecek ruang yang kosong dan langsung booking dari HP, tanpa harus datang ke perpustakaan untuk melihat buku catatan.",
        "Mahasiswa melihat jadwal real-time per ruang (slot 30 menit), memilih jam di kalender, lalu mendapat kode booking. Mereka juga bisa booking lewat asisten AI dengan bahasa sehari-hari, misalnya \"ruang buat 5 orang besok jam 2\". AI mencarikan slot lalu menampilkan kartu konfirmasi, dan booking baru tersimpan setelah mahasiswa menekan Konfirmasi. Saat datang, mereka check-in dengan kode/QR yang tertempel di pintu ruangan.",
        "Petugas perpustakaan punya dashboard untuk check-in, booking walk-in, riwayat dengan pencarian dan ekspor CSV, laporan pemakaian dengan ringkasan AI, serta fitur digitalisasi: foto halaman buku booking lama lalu AI membaca tulisan tangannya menjadi tabel untuk direview.",
        "Sistem menjaga aturan secara otomatis: jam layanan, durasi maksimal, jumlah peserta, batas booking aktif, status no-show kalau tidak check-in, dan anti double booking yang dijaga di aplikasi sekaligus di database PostgreSQL. Aku membangun proyek ini sendiri, dari desain sampai deploy di Vercel.",
      ],
      en: [
        "AntreKita (Book Easily, Manage Digitally) is a reservation system for the discussion rooms at Institut Teknologi Del's library. Students can check which rooms are free and book straight from their phone, instead of walking to the library to read the paper logbook.",
        "Students see a real-time schedule per room (30-minute slots), pick times on a calendar and get a booking code. They can also book through an AI assistant in everyday language, e.g. \"a room for 5 people tomorrow at 2\". The AI finds a slot and shows a confirmation card, and the booking is only saved after the student taps Confirm. On arrival they check in with the code/QR posted on the room door.",
        "Library staff get a dashboard for check-ins, walk-in bookings, searchable history with CSV export, usage reports with an AI summary, and a digitization tool: photograph a page of the old booking book and the AI reads the handwriting into a table for review.",
        "The system enforces the rules automatically: opening hours, maximum duration, group size, active-booking limit, no-show status when nobody checks in, and double-booking protection in both the app and the PostgreSQL database. I built it on my own, from design to deployment on Vercel.",
      ],
    },
    features: {
      id: ["Jadwal ruang real-time & booking dari kalender", "Asisten AI booking (Google Gemini, function calling)", "Check-in dengan kode/QR di pintu ruangan", "Dashboard petugas, riwayat & ekspor CSV", "Digitalisasi buku booking dengan AI vision", "Laporan pemakaian + ringkasan AI", "Anti double booking di aplikasi & database"],
      en: ["Real-time room schedule & calendar booking", "AI booking assistant (Google Gemini, function calling)", "Check-in with a code/QR on the room door", "Staff dashboard, history & CSV export", "Booking-book digitization with AI vision", "Usage reports + AI summary", "Double-booking protection in app & database"],
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Gemini AI", "Tailwind CSS"],
    image: "/projects/antrekita-cover.jpg",
    screens: [
      { src: "/projects/antrekita-app-1.png", kind: "phone", caption: { id: "Jadwal & pilih jam (HP)", en: "Schedule & time picker (mobile)" } },
      { src: "/projects/antrekita-app-2.png", kind: "phone", caption: { id: "Booking berhasil", en: "Booking confirmed" } },
      { src: "/projects/antrekita-beranda.png", kind: "web", caption: { id: "Beranda", en: "Home page" } },
      { src: "/projects/antrekita-petugas.png", kind: "web", caption: { id: "Dashboard petugas", en: "Staff dashboard" } },
      { src: "/projects/antrekita-laporan.png", kind: "web", caption: { id: "Laporan pemakaian", en: "Usage report" } },
    ],
    team: [],
    demo: "https://antrekita.vercel.app",
    repo: "https://github.com/MonicaPanjaitan07/antrekita",
  },
  {
    key: "invoiceguard",
    title: "InvoiceGuard",
    label: { id: "Automation Hackathon · 2026", en: "Automation Hackathon · 2026" },
    role: "RPA Developer",
    short: {
      id: "Robot UiPath yang memverifikasi invoice vendor dengan Master PO, tapi keputusan untuk invoice bermasalah tetap di tangan manusia.",
      en: "A UiPath robot that checks vendor invoices against the Master PO, while people still decide on the problematic ones.",
    },
    text: {
      id: [
        "InvoiceGuard adalah robot RPA (Robotic Process Automation) yang aku buat sendiri di UiPath Studio untuk Automation Hackathon dengan tema \"Human in the Lead\".",
        "Masalahnya: staf keuangan biasanya mencocokkan setiap invoice vendor dengan Purchase Order (PO) secara manual, yaitu buka PDF, cari nomor PO di Excel, lalu bandingkan vendor dan totalnya. Cara ini lambat (sekitar 5 menit per invoice) dan rawan terlewat, misalnya invoice duplikat atau harga yang dinaikkan.",
        "Robot membaca semua invoice PDF, mengambil datanya dengan Regex, lalu mencocokkannya dengan Master PO. Invoice yang cocok langsung ditandai Lolos. Invoice yang bermasalah tidak diputuskan oleh robot: robot menampilkan jendela persetujuan, lalu staf memilih Setujui, Tolak, atau Tunda dan menulis catatan.",
        "Semua hasil dan keputusan manusia dicatat ke laporan Excel, dan invoice yang selesai dipindah ke folder arsip. Setiap invoice dibungkus Try Catch, jadi satu file yang rusak tidak menghentikan proses. Robot berjalan tanpa internet, password, maupun API key.",
        "Hasil uji coba dengan 8 invoice: semua 4 masalah tertangkap beserta alasannya. Robot selesai dalam 155 detik, dibanding sekitar 40 menit kalau dikerjakan manual — sekitar 15× lebih cepat, sudah termasuk waktu staf memberi keputusan.",
      ],
      en: [
        "InvoiceGuard is an RPA (Robotic Process Automation) robot I built on my own in UiPath Studio for an Automation Hackathon themed \"Human in the Lead\".",
        "The problem: finance staff usually match every vendor invoice against its Purchase Order (PO) by hand, opening the PDF, finding the PO number in Excel, then comparing vendor and total. It's slow (about 5 minutes per invoice) and easy to miss things like duplicate invoices or inflated prices.",
        "The robot reads every invoice PDF, extracts the data with Regex, and matches it against the Master PO. Matching invoices are marked Passed automatically. Problematic invoices are never decided by the robot: it shows an approval window and the staff member chooses Approve, Reject or Hold and writes a note.",
        "All results and human decisions are written to an Excel report, and processed invoices are moved to an archive folder. Each invoice is wrapped in Try Catch, so one broken file doesn't stop the run. The robot needs no internet, passwords or API keys.",
        "In a test with 8 invoices, all 4 problems were caught with their reasons. The robot finished in 155 seconds versus about 40 minutes by hand — roughly 15× faster, including the time staff spent deciding.",
      ],
    },
    features: {
      id: ["Baca invoice PDF & ekstrak data dengan Regex", "Cocokkan otomatis dengan Master PO (Excel)", "Deteksi duplikat, PO tidak terdaftar, vendor & total berbeda", "Dialog persetujuan manusia: Setujui / Tolak / Tunda + catatan", "Laporan verifikasi Excel & arsip otomatis", "Penanganan error per invoice (Try Catch)", "±15× lebih cepat dari proses manual"],
      en: ["Reads invoice PDFs & extracts data with Regex", "Auto-matches against the Master PO (Excel)", "Detects duplicates, unknown POs, vendor & total mismatches", "Human approval dialog: Approve / Reject / Hold + note", "Excel verification report & automatic archiving", "Per-invoice error handling (Try Catch)", "About 15× faster than the manual process"],
    },
    stack: ["UiPath Studio", "VB.NET", "Regex", "Excel", "PDF"],
    image: "/projects/invoiceguard-cover.jpg",
    screens: [
      { src: "/projects/invoiceguard-studio.png", kind: "web", wide: true, caption: { id: "Workflow Main.xaml di UiPath Studio", en: "Main.xaml workflow in UiPath Studio" } },
      { src: "/projects/invoiceguard-alur-otomasi.png", kind: "web", caption: { id: "Alur: robot memeriksa, manusia memutuskan", en: "Flow: the robot checks, people decide" } },
      { src: "/projects/invoiceguard-ringkasan.png", kind: "web", caption: { id: "Ringkasan otomatis di akhir proses", en: "Automatic summary at the end of a run" } },
      { src: "/projects/invoiceguard-excel.png", kind: "web", wide: true, caption: { id: "Laporan verifikasi Excel (hasil robot)", en: "Excel verification report (robot output)" } },
      { src: "/projects/invoiceguard-dampak.png", kind: "web", wide: true, caption: { id: "Dampak: dari 40 menit menjadi kurang dari 3 menit", en: "Impact: from 40 minutes to under 3 minutes" } },
    ],
    team: [],
    demo: "",
    repo: "https://github.com/MonicaPanjaitan07/InvoiceGuard",
  },
  {
    key: "pardede",
    title: "Pardede Catering App",
    label: { id: "Proyek Akhir · 2026", en: "Final Project · 2026" },
    role: "UI/UX Designer, Developer & Tester",
    short: {
      id: "Aplikasi pemesanan katering online: aplikasi mobile untuk pelanggan dan website admin untuk mengelola semua pesanan.",
      en: "An online catering ordering system: a mobile app for customers and an admin website to manage every order.",
    },
    text: {
      id: [
        "Pardede Catering adalah sistem pemesanan katering secara online. Pelanggan tidak perlu datang atau menelepon — cukup buka aplikasi, pilih menu (nasi box, prasmanan, snack box), lalu pesan.",
        "Aplikasi mobile khusus untuk pelanggan: mereka bisa membuat akun, masuk dengan akun tersebut, melihat menu populer dan terlaris, memesan, membayar, dan mengobrol langsung dengan pihak katering lewat chat real-time.",
        "Di sisi lain, website admin dipakai pihak Pardede Catering untuk mengelola semua pesanan yang masuk — mulai dari memantau status pesanan sampai melihat ringkasan penjualan di dashboard.",
        "Peranku: merancang UI/UX dan prototipe interaktif di Figma, ikut membangun aplikasinya dengan Laravel dan MySQL bersama tim, lalu menguji aplikasinya dengan Katalon Studio supaya fitur-fitur utamanya berjalan dengan benar. Proyek ini kami presentasikan di pameran proyek kampus IT Del.",
      ],
      en: [
        "Pardede Catering is an online catering ordering system. Customers no longer need to visit or call — they open the app, pick a menu (rice boxes, buffet, snack boxes) and order.",
        "The mobile app is for customers only: they can create an account, sign in with it, browse popular and best-selling menus, place orders, pay, and talk to the caterer through real-time chat.",
        "On the other side, the admin website lets Pardede Catering manage every incoming order — from tracking order status to viewing a sales summary on the dashboard.",
        "My role: designing the UI/UX and interactive prototypes in Figma, helping build the app with Laravel and MySQL as part of the team, and testing it with Katalon Studio to make sure the main features worked correctly. We presented it at the IT Del campus project exhibition.",
      ],
    },
    features: {
      id: ["Daftar & masuk akun pelanggan", "Katalog menu per kategori", "Pemesanan & pembayaran", "Chat real-time", "Dashboard admin untuk kelola pesanan"],
      en: ["Customer sign-up & sign-in", "Menu catalog by category", "Ordering & payment", "Real-time chat", "Admin dashboard to manage orders"],
    },
    stack: ["Laravel", "MySQL", "Figma", "Katalon Studio"],
    image: "/projects/pardede-cover.jpg",
    screens: [
      { src: "/projects/pardede-app-1.png", kind: "phone", caption: { id: "Halaman pembuka", en: "Welcome screen" } },
      { src: "/projects/pardede-app-2.png", kind: "phone", caption: { id: "Daftar akun", en: "Sign up" } },
      { src: "/projects/pardede-app-3.png", kind: "phone", caption: { id: "Beranda pelanggan", en: "Customer home" } },
      { src: "/projects/pardede-admin.png", kind: "web", caption: { id: "Login admin (website)", en: "Admin login (website)" } },
    ],
    team: [
      { src: "/projects/pardede-team-1.jpg", caption: { id: "Pameran proyek kampus", en: "Campus project exhibition" } },
      { src: "/projects/pardede-team-2.jpg", caption: { id: "Tim Pardede Catering", en: "The Pardede Catering team" } },
    ],
    demo: "/demo/pardede-catering/login.html",
    repo: "https://github.com/MonicaPanjaitan07/Pardede-Catering-App",
  },
  {
    key: "firman-taylor",
    title: "Web Firman Taylor",
    label: { id: "Proyek Akhir · 2025", en: "Final Project · 2025" },
    role: "UI/UX Designer & Developer",
    short: {
      id: "Website pemesanan jahit online, supaya pelanggan tidak perlu capek datang dan antre di tukang jahit.",
      en: "An online tailoring order website, so customers don't have to travel and queue at the tailor.",
    },
    text: {
      id: [
        "Web Firman Taylor adalah website pemesanan jahitan secara online. Tujuannya memudahkan pelanggan: mereka bisa memesan dari rumah tanpa harus capek pergi dan mengantre di tempat tukang jahit.",
        "Pelanggan bisa membuat pesanan dan memantau status jahitannya, sementara pemilik usaha mengelola daftar pesanan lewat panel admin.",
        "Peranku: merancang tampilan dan prototipe di Figma, lalu membangun fitur pemesanan, pelacakan status pesanan, dan pengelolaan pesanan dengan Laravel, PHP, dan MySQL.",
      ],
      en: [
        "Web Firman Taylor is an online tailoring order website. It makes life easier for customers: they can order from home instead of travelling to the tailor and waiting in line.",
        "Customers place orders and track the status of their tailoring, while the owner manages the order list from an admin panel.",
        "My role: designing the interface and prototype in Figma, then building ordering, order-status tracking and order management with Laravel, PHP and MySQL.",
      ],
    },
    features: {
      id: ["Pemesanan jahit online", "Pelacakan status pesanan", "Panel admin untuk kelola pesanan"],
      en: ["Online tailoring orders", "Order status tracking", "Admin panel to manage orders"],
    },
    stack: ["Laravel", "PHP", "MySQL", "Figma"],
    image: "/projects/firman-cover.jpg",
    screens: [
      { src: "/projects/firman-beranda.png", kind: "web", caption: { id: "Beranda", en: "Home page" } },
      { src: "/projects/firman-tentang.png", kind: "web", caption: { id: "Tentang", en: "About" } },
      { src: "/projects/firman-pemesanan.png", kind: "web", caption: { id: "Halaman pemesanan", en: "Order page" } },
      { src: "/projects/firman-admin-login.png", kind: "web", caption: { id: "Login admin", en: "Admin login" } },
      { src: "/projects/firman-admin-dashboard.png", kind: "web", caption: { id: "Dashboard admin", en: "Admin dashboard" } },
      { src: "/projects/firman-admin-modifikasi.png", kind: "web", caption: { id: "Kelola pesanan (admin)", en: "Manage orders (admin)" } },
    ],
    team: [
      { src: "/projects/firman-taylor-team.jpg", caption: { id: "Tim Web Firman Taylor", en: "The Web Firman Taylor team" } },
      { src: "/projects/firman-taylor-team-2.jpg", caption: { id: "Bersama tim", en: "With the team" } },
    ],
    demo: "/demo/firman-taylor/index.html",
    repo: "https://github.com/MonicaPanjaitan07/web-firman-taylor",
  },
];
// ✏️ Semua isi portofolio diedit di file ini.
// Teks dua bahasa ditulis { id: "...", en: "..." }.

export const site = {
  name: "Monica Putri Lestari Panjaitan",
  short: "Lestari",
  handle: "@lestariiipjtan",
  photo: "/images/lestari.jpg",
  avatar: "/images/avatar.jpg",
  location: "Toba, Sumatera Utara",
  status: { id: "Terbuka untuk magang", en: "Open to work" },
  // Teks status yang berganti otomatis di bawah nama
  statuses: {
    en: ["Open to Internship Opportunities", "Ready to Learn & Grow", "Passionate About Technology", "Eager to Gain Experience", "Ready for New Challenges"],
    id: ["Terbuka untuk Kesempatan Magang", "Siap Belajar & Berkembang", "Bersemangat di Dunia Teknologi", "Ingin Menambah Pengalaman", "Siap Menghadapi Tantangan Baru"],
  },
  role: { id: "Teknologi Informasi · IT Del", en: "Information Technology · IT Del" },
  headline: "Full-Stack Developer · UI/UX Designer · Software Quality Assurance",
  email: "monikaapanjaitan07@gmail.com",
  whatsapp: "6281717377269",
  chatText: "Halo Lestari, aku lihat portofoliomu dan mau ngobrol!",
  music: "/music/bye-ariana.mp3", // lagu latar, langsung diputar saat web dibuka
  cv: "/cv-monica-putri-lestari-panjaitan.pdf", // file CV di folder public (kosongkan "" untuk menyembunyikan tombol)
};

export const socials = [
  { key: "email", label: "Email", value: "monikaapanjaitan07@gmail.com", href: "mailto:monikaapanjaitan07@gmail.com" },
  { key: "whatsapp", label: "WhatsApp", value: "0817 1737 7269", href: "https://wa.me/6281717377269" },
  { key: "linkedin", label: "LinkedIn", value: "Monica Putri Lestari Panjaitan", href: "https://www.linkedin.com/in/monica-putri-lestari-panjaitan-b600b7372" },
  { key: "instagram", label: "Instagram", value: "@lestariiipjtan", href: "https://instagram.com/lestariiipjtan" },
  { key: "github", label: "GitHub", value: "MonicaPanjaitan07", href: "https://github.com/MonicaPanjaitan07" },
  { key: "tiktok", label: "TikTok", value: "@sleepybutterfly7", href: "https://www.tiktok.com/@sleepybutterfly7" },
];

export const ui = {
  id: {
    nav: { home: "Beranda", about: "Tentang", achievements: "Pencapaian", projects: "Proyek", dashboard: "Dashboard", contact: "Kontak" },
    dash: {
      sub: "Statistik pengunjung portofolio ini dan aktivitas GitHub-ku, diperbarui otomatis.",
      visitors: "Analitik Pengunjung", visitorsSub: "Siapa saja yang mampir ke portofolio ini.",
      views: "Tayangan halaman", uniq: "Pengunjung", countries: "Negara", topDevice: "Perangkat terbanyak", topSource: "Sumber terbanyak",
      device: { Desktop: "Komputer", Mobile: "HP", Tablet: "Tablet" },
      trend: "Tren kunjungan", days30: "30 hari", allTime: "Semua",
      topCountries: "Negara teratas", topCities: "Kota teratas",
      notReady: "Analitik pengunjung belum aktif",
      notReadyText: "Sambungkan Upstash Redis di Vercel (lihat README) supaya angka pengunjung mulai tercatat. Pesan ini hanya terlihat di localhost.",
      ghSub: "Aktivitas coding-ku di GitHub.", ghError: "Data GitHub belum bisa dimuat. Coba lagi nanti.",
      contribYear: "Kontribusi (1 tahun)", repos: "Repositori", stars: "Bintang", followers: "Pengikut",
      contribTitle: "Kontribusi setahun terakhir", contribs: "kontribusi", less: "Sedikit", more: "Banyak",
      languages: "Bahasa yang sering dipakai", recent: "Repositori terbaru", updated: "diperbarui",
    },
    hi: "Halo, aku Monica",
    intro: "Mahasiswa Teknologi Informasi di Institut Teknologi Del yang fokus di Full-Stack Development, UI/UX Design, dan Software Quality Assurance. Lewat proyek tim, pelatihan, dan kompetisi, aku memadukan desain dan kemampuan teknis untuk membuat solusi digital yang mudah dipakai. Saat ini sedang mencari kesempatan magang.",
    contactMe: "Hubungi aku",
    skills: "Keahlian", skillsSub: "Teknologi dan alat yang aku gunakan.",
    all: "Semua",
    latest: "Pencapaian terbaru", latestSub: "Sertifikat dan penghargaan yang paling baru.",
    seeAll: "Lihat semua",
    aboutSub: "Perkenalan singkat tentang aku.",
    regards: "Salam hangat,",
    education: "Pendidikan", educationSub: "Perjalanan sekolahku.",
    experience: "Pengalaman", experienceSub: "Organisasi dan kepanitiaan.",
    achSub: "Kumpulan sertifikat, penghargaan, dan pelatihan yang aku ikuti.",
    tabs: { official: "Sertifikat resmi", course: "Kursus & pelatihan" },
    tabNote: { official: "Sertifikasi, kompetisi, dan kepanitiaan.", course: "Sertifikat keikutsertaan dari mini course dan bootcamp — bukan sertifikasi resmi." },
    languages: "Bahasa", languagesSub: "Bahasa yang aku kuasai.",
    interests: "Minat lain",
   
    search: "Cari sertifikat...", total: "Total", empty: "Tidak ada yang cocok.",
    issued: "Diterbitkan", validUntil: "Berlaku sampai", credential: "ID kredensial", openPdf: "Buka PDF", verify: "Verifikasi",
    projSub: "Proyek yang pernah aku kerjakan, sebagian besar bersama tim.",
    details: "Lihat detail", overview: "Tentang proyek", features: "Fitur utama", screens: "Tampilan aplikasi", team: "Anggota kelompok", role: "Peran", demo: "Demo", code: "Kode", visit: "Kunjungi web", live: "Live", livePreview: "Coba langsung", liveSub: "Ini web aslinya yang sedang online — bisa langsung dicoba di sini.", openTab: "Buka di tab baru",
    contactSub: "Yuk terhubung.", findMe: "Temukan aku di",
    sendMsg: "Ngobrol yuk", sendMsgSub: "Pilih dulu mau ngobrolin apa, nanti pesannya terkirim lewat WhatsApp atau email.",
    chatRoom: {
      status: "biasanya balas dalam beberapa jam", today: "Hari ini",
      hello: "Haii, makasih udah mampir ke sini!",
      ask: "Mau ngobrolin apa nih?",
      change: "Ganti topik",
      topics: [
        { key: "project", label: "Ajak kerja sama proyek", reply: "Asik! Ceritain sedikit proyeknya ya: mau bikin apa, untuk siapa, dan kira-kira kapan targetnya.", placeholder: "Contoh: aku butuh website pemesanan untuk usaha katering, targetnya bulan depan..." },
        { key: "intern", label: "Tawaran magang", reply: "Wah, makasih banyak! Boleh sebutin nama perusahaan, posisinya, dan cara aku bisa daftar ya.", placeholder: "Contoh: kami dari PT ..., lagi buka magang Web Developer..." },
        { key: "hi", label: "Cuma mau say hi", reply: "Haii juga! Seneng banget kamu nyapa. Tulis aja apa pun yang mau kamu bilang.", placeholder: "Tulis sapaanmu di sini..." },
        { key: "ask", label: "Mau tanya-tanya", reply: "Boleh banget, tanya aja! Soal proyek, kuliah, atau sertifikat juga boleh.", placeholder: "Tulis pertanyaanmu di sini..." },
      ],
    },
    yourName: "Nama kamu", yourMsg: "Pesan", viaWa: "Kirim via WhatsApp", viaMail: "Kirim via Email",
    copy: "Salin", copied: "Tersalin",
    layoutLabel: "Ganti posisi navigasi", layoutTop: "Navigasi di atas", layoutSide: "Navigasi di samping",
    close: "Tutup", menu: "Menu", lang: "Bahasa", theme: { light: "Terang", dark: "Gelap", nature: "Alam" },
    music: "Musik latar", chat: "Chat lewat WhatsApp",
    rights: "Hak cipta dilindungi.",
  },
  en: {
    nav: { home: "Home", about: "About", achievements: "Achievements", projects: "Projects", dashboard: "Dashboard", contact: "Contact" },
    dash: {
      sub: "Visitor statistics for this portfolio and my GitHub activity, updated automatically.",
      visitors: "Visitor Analytics", visitorsSub: "Who's been stopping by this portfolio.",
      views: "Page views", uniq: "Visitors", countries: "Countries", topDevice: "Top device", topSource: "Top source",
      device: { Desktop: "Computer", Mobile: "Mobile", Tablet: "Tablet" },
      trend: "Traffic trend", days30: "30 days", allTime: "All time",
      topCountries: "Top countries", topCities: "Top cities",
      notReady: "Visitor analytics isn't active yet",
      notReadyText: "Connect Upstash Redis in Vercel (see README) so visits start being counted. This message only shows on localhost.",
      ghSub: "My coding activity on GitHub.", ghError: "Couldn't load GitHub data right now. Please try again later.",
      contribYear: "Contributions (1 year)", repos: "Repositories", stars: "Stars", followers: "Followers",
      contribTitle: "Contributions in the last year", contribs: "contributions", less: "Less", more: "More",
      languages: "Most used languages", recent: "Recent repositories", updated: "updated",
    },
    hi: "Hi, I'm Monica",
    intro: "Information Technology student at Del Institute of Technology focused on Full-Stack Development, UI/UX Design and Software Quality Assurance. Through team projects, training programs and competitions, I combine design and technical skills to build digital solutions that are easy to use. Currently looking for an internship.",
    contactMe: "Contact me",
    skills: "Skills", skillsSub: "Technologies and tools I work with.",
    all: "All",
    latest: "Latest achievements", latestSub: "My most recent certificates and awards.",
    seeAll: "See all",
    aboutSub: "A short introduction to who I am.",
    regards: "Best regards,",
    education: "Education", educationSub: "My school journey.",
    experience: "Experience", experienceSub: "Organizations and committees.",
    achSub: "A collection of certificates, awards and trainings I've completed.",
    tabs: { official: "Official certificates", course: "Courses & training" },
    tabNote: { official: "Certifications, competitions and committees.", course: "Participation certificates from mini courses and bootcamps — not official certifications." },
    languages: "Languages", languagesSub: "Languages I speak.",
    interests: "Other interests",
   
    search: "Search certificates...", total: "Total", empty: "Nothing matches.",
    issued: "Issued", validUntil: "Valid until", credential: "Credential ID", openPdf: "Open PDF", verify: "Verify",
    projSub: "Projects I've worked on, mostly as part of a team.",
    details: "View details", overview: "About the project", features: "Key features", screens: "App screens", team: "Team members", role: "Role", demo: "Demo", code: "Code", visit: "Visit site", live: "Live", livePreview: "Try it live", liveSub: "This is the real, deployed site — you can try it right here.", openTab: "Open in new tab",
    contactSub: "Let's get in touch.", findMe: "Find me on",
    sendMsg: "Let's chat", sendMsgSub: "Pick what you'd like to talk about, then send it through WhatsApp or email.",
    chatRoom: {
      status: "usually replies within a few hours", today: "Today",
      hello: "Hi, thanks for stopping by!",
      ask: "What would you like to talk about?",
      change: "Change topic",
      topics: [
        { key: "project", label: "Work on a project together", reply: "Nice! Tell me a bit about it: what you want to build, who it's for, and your rough timeline.", placeholder: "e.g. I need an ordering website for my catering business, due next month..." },
        { key: "intern", label: "Internship offer", reply: "Oh, thank you so much! Could you share the company, the role, and how I can apply?", placeholder: "e.g. We're from ..., hiring a Web Developer intern..." },
        { key: "hi", label: "Just saying hi", reply: "Hi there! Really happy you said hello. Write anything you like.", placeholder: "Write your hello here..." },
        { key: "ask", label: "Ask a question", reply: "Sure, ask away! Projects, college, or certificates are all fine.", placeholder: "Write your question here..." },
      ],
    },
    yourName: "Your name", yourMsg: "Message", viaWa: "Send via WhatsApp", viaMail: "Send via Email",
    copy: "Copy", copied: "Copied",
    layoutLabel: "Switch navigation position", layoutTop: "Navigation on top", layoutSide: "Navigation on the side",
    close: "Close", menu: "Menu", lang: "Language", theme: { light: "Light", dark: "Dark", nature: "Nature" },
    music: "Background music", chat: "Chat on WhatsApp",
    rights: "All rights reserved.",
  },
};

export const about = {
  id: [
    "Halo! Aku Monica Putri Lestari Panjaitan, biasa dipanggil Lestari. Aku berasal dari Silaen, Toba, dan sekarang kuliah Teknologi Informasi di Institut Teknologi Del (2024 – 2027).",
    "Di luar ngoding, aku hampir selalu ditemani lagu-lagu barat, dari NIKI, Taylor Swift, sampai LANY. Tempat impianku itu Swiss: rebahan di rumput hijaunya sambil memandangi gunung, tanpa mikirin deadline. Jadi untuk sekarang, aku lagi kerja keras dan nabung dulu, biar suatu hari bisa benar-benar sampai ke sana.",
    "Soal bikin aplikasi, bagian yang paling aku suka itu desainnya. Biasanya aku mulai dari corat-coret di Figma dulu, baru lanjut ngoding pakai Laravel atau Next.js, terus aku tes pakai Katalon biar nggak ada yang error pas dipakai orang.",
    "Proyek yang udah aku kerjain: Web Firman Taylor buat pesan jahitan online, aplikasi Pardede Catering buat pesan katering, AntreKita buat booking ruang diskusi di perpus kampus (yang ini aku bikin sendiri, ada asisten AI-nya juga!), sama InvoiceGuard, robot UiPath yang bantu ngecek invoice.",
    "Aku juga udah nyelesain sertifikasi AWS Certified Cloud Practitioner, Oracle AI Database, dan Oracle Cloud AI Foundations, plus tiga kelas Dicoding: Python, Cloud & Gen AI di AWS, dan Spec-Driven Development dengan Kiro. Pernah dapet juara 5 di Pixelnoid Dev Weekend, dan beberapa kali ikut jadi panitia acara kampus.",
    "Sekarang aku lagi cari tempat magang buat belajar dari proyek beneran, sambil pelan-pelan nabung buat tiket ke Swiss.",
  ],
  en: [
    "Hi! I'm Monica Putri Lestari Panjaitan — most people call me Lestari. I'm from Silaen, Toba, and I'm studying Information Technology at Del Institute of Technology (2024 – 2027).",
    "Outside of code, there's almost always music playing, from NIKI and Taylor Swift to LANY. My dream place is Switzerland: lying on the green grass, looking at the mountains, and not thinking about deadlines for a while. So for now, I'm working hard and saving up, so one day I can actually be there.",
    "When it comes to building apps, design is my favorite part. I usually start by sketching in Figma, then code it with Laravel or Next.js, and test it with Katalon so nothing breaks when people actually use it.",
    "Some projects I've worked on: Web Firman Taylor for ordering tailoring online, the Pardede Catering app for ordering catering, AntreKita for booking discussion rooms at my campus library (built this one solo, with an AI assistant too!), and InvoiceGuard, a UiPath robot that helps check invoices.",
    "I've also finished the AWS Certified Cloud Practitioner, Oracle AI Database, and Oracle Cloud AI Foundations certifications, plus three Dicoding classes: Python, Cloud & Gen AI on AWS, and Spec-Driven Development with Kiro. I placed 5th at Pixelnoid Dev Weekend, and I've joined the committee for a few campus events.",
    "Right now I'm looking for an internship where I can learn from real projects, while slowly saving up for that ticket to Switzerland.",
  ],
};

export const languages = [
  { name: { id: "Bahasa Indonesia", en: "Indonesian" }, level: { id: "Bahasa ibu", en: "Native" }, pct: 100 },
  { name: { id: "Bahasa Inggris", en: "English" }, level: { id: "Menengah", en: "Intermediate" }, pct: 60 },
];

// logo: taruh gambar di public/logos. years: isi tahunnya, mis. "2024 – sekarang".
export const education = [
  {
    school: "Institut Teknologi Del",
    detail: { id: "Teknologi Informasi", en: "Information Technology" },
    place: "Laguboti, Toba",
    years: "2024 – 2027",
    logo: "/logos/itdel.png",
  },
  {
    school: "SMA Negeri 1 Silaen",
    detail: { id: "Jurusan IPA", en: "Science Program (IPA)" },
    place: "Silaen, Toba",
    years: "2021 – 2024",
    logo: "/logos/sman1-silaen.png",
  },
];

export const experience = [
  {
    title: { id: "Panitia Dokumentasi Kaderisasi Mahasiswa Baru Angkatan 2026", en: "Documentation Committee, Freshmen Cadre Program (Class of 2026)" },
    org: "Institut Teknologi Del",
    when: { id: "Okt 2026", en: "Oct 2026" },
    logo: "/logos/itdel.png",
    text: {
      id: "Bertugas di divisi dokumentasi, mengabadikan kegiatan kaderisasi mahasiswa baru angkatan 2026 lewat foto dan video.",
      en: "Served in the documentation division, capturing the Class of 2026 freshmen cadre program in photos and videos.",
    },
  },
  {
    title: { id: "Panitia Dekorasi Wisuda & Inaugurasi (Dies Natalis) 2026", en: "Decoration Committee, Graduation & Inauguration (Dies Natalis) 2026" },
    org: "Institut Teknologi Del",
    when: { id: "2026", en: "2026" },
    logo: "/logos/itdel.png",
    text: {
      id: "Ikut menyiapkan dekorasi untuk acara wisuda dan inaugurasi Dies Natalis IT Del.",
      en: "Helped prepare the decorations for IT Del's graduation and Dies Natalis inauguration events.",
    },
  },
  {
    title: { id: "Panitia Bebras Challenge 2025", en: "Committee Member, Bebras Challenge 2025" },
    org: "Biro Bebras · Institut Teknologi Del",
    when: { id: "Nov 2025", en: "Nov 2025" },
    logo: "/logos/itdel.png",
    text: {
      id: "Ikut menyiapkan dan menjalankan Bebras Challenge, tantangan berpikir komputasional untuk siswa sekolah.",
      en: "Helped prepare and run the Bebras Challenge, a computational-thinking challenge for school students.",
    },
  },
];

// Sertifikat: gambar & PDF di public/certificates
// kind: "official" = sertifikat resmi, "course" = mini course / bootcamp (tab terpisah)
export const achievements = [
  {
    key: "dicoding-python", kind: "official", type: "cert",
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    code: "2VX3V5O64PYQ",
    tags: ["Python", "Programming"],
    date: { id: "2 Desember 2026", en: "December 2, 2026" },
    valid: { id: "2 Desember 2029", en: "December 2, 2029" },
    img: "/certificates/dicoding-python.jpg", pdf: "/certificates/dicoding-python.pdf",
    verify: "https://www.dicoding.com/certificates/2VX3V5O64PYQ",
    hotspot: [68.8, 65.9, 22, 17.8], // QR + link verifikasi di gambar
  },
  {
    key: "aws", kind: "official", type: "cert",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    code: "f6652e6f1b68412cb9afde4c54251fc7",
    tags: ["AWS", "Cloud"],
    date: { id: "14 November 2026", en: "November 14, 2026" },
    valid: { id: "14 November 2029", en: "November 14, 2029" },
    img: "/certificates/aws.jpg", pdf: "/certificates/aws.pdf",
    verify: "https://aws.amazon.com/verification",
    hotspot: [26.5, 72.8, 39, 5.6], // posisi tulisan link di gambar (kiri, atas, lebar, tinggi dalam %)
  },
  {
    key: "dicoding-kiro", kind: "official", type: "cert",
    title: "Spec-Driven Development dengan Kiro",
    issuer: "Dicoding Indonesia",
    code: "KEXLM29RRZG2",
    tags: ["Kiro", "Spec-Driven Development", "AI-assisted Development"],
    date: { id: "30 November 2026", en: "November 30, 2026" },
    valid: { id: "30 November 2029", en: "November 30, 2029" },
    img: "/certificates/dicoding-kiro.jpg", pdf: "/certificates/dicoding-kiro.pdf",
    verify: "https://www.dicoding.com/certificates/KEXLM29RRZG2",
    hotspot: [68.8, 65.9, 22, 17.8], // QR + link verifikasi di gambar
  },
  {
    key: "oracle-oci-ai", kind: "official", type: "cert",
    title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    issuer: "Oracle University",
    code: "331698388OCI26AICFA",
    tags: ["Oracle", "OCI", "AI", "Cloud"],
    date: { id: "14 November 2026", en: "November 14, 2026" },
    valid: { id: "14 November 2028", en: "November 14, 2028" },
    img: "/certificates/oracle-oci-ai.jpg", pdf: "/certificates/oracle-oci-ai.pdf",
    verify: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=0700418c6911fca28fccb3238ff877e414c2907d8dded26b2f057c7e902ca8b6",
    hotspot: [80.2, 59.6, 9.4, 14.2], // QR "scan to verify" di gambar
  },
  {
    key: "dicoding-aws-genai", kind: "official", type: "cert",
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding Indonesia",
    code: "JLX1K5D2JP72",
    tags: ["AWS", "Cloud", "Gen AI"],
    date: { id: "30 November 2026", en: "November 30, 2026" },
    valid: { id: "30 November 2029", en: "November 30, 2029" },
    img: "/certificates/dicoding-aws-genai.jpg", pdf: "/certificates/dicoding-aws-genai.pdf",
    verify: "https://www.dicoding.com/certificates/JLX1K5D2JP72",
    hotspot: [68.8, 65.9, 22, 17.8], // QR + link verifikasi di gambar
  },
  {
    key: "oracle", kind: "official", type: "cert",
    title: "Oracle AI Database Certified Foundations Associate",
    issuer: "Oracle University",
    code: "331698388OCI26DCFA",
    tags: ["Oracle", "Database", "AI"],
    date: { id: "17 September 2026", en: "September 17, 2026" },
    valid: { id: "17 September 2028", en: "September 17, 2028" },
    img: "/certificates/oracle.jpg", pdf: "/certificates/oracle.pdf",
  },
  {
    key: "pixelnoid", kind: "official", type: "competition",
    title: { id: "Juara 5 — Pixelnoid Dev Weekend Season 2", en: "5th Place — Pixelnoid Dev Weekend Season 2" },
    issuer: "PixelNoid Digi Academy",
    code: "Mini Competition",
    tags: ["Machine Learning", "Laravel"],
    date: { id: "11–12 Juli 2026", en: "July 11–12, 2026" },
    img: "/certificates/pixelnoid.jpg", pdf: "/certificates/pixelnoid.pdf",
  },
  {
    key: "bebras", kind: "official", type: "committee",
    title: { id: "Panitia Bebras Challenge 2025", en: "Committee Member, Bebras Challenge 2025" },
    issuer: "Bebras Indonesia × IT Del",
    code: "002/ITDEL/BC/XI/2026",
    tags: ["Bebras", "Computational Thinking"],
    date: { id: "15 November 2025", en: "November 15, 2025" },
    img: "/certificates/bebras.jpg", pdf: "/certificates/bebras.pdf",
  },
  {
    key: "dibimbing", kind: "course", type: "bootcamp",
    title: "Data Engineer Bootcamp (DSF 53.0)",
    issuer: "Dibimbing",
    code: { id: "Bootcamp 5 hari", en: "5-day bootcamp" },
    tags: ["Data Engineering"],
    date: { id: "13–17 Juli 2026", en: "July 13–17, 2026" },
    img: "/certificates/dibimbing-data-engineer.jpg", pdf: "/certificates/dibimbing-data-engineer.pdf",
  },
  {
    key: "rework-cyber", kind: "course", type: "mini",
    title: "Cyber Security Fundamentals",
    issuer: "ReWork Academy",
    code: { id: "Mini course 2 hari", en: "2-day mini course" },
    tags: ["Cyber Security"],
    date: { id: "4–5 Juli 2026", en: "July 4–5, 2026" },
    img: "/certificates/rework-cyber-security.jpg", pdf: "/certificates/rework-cyber-security.pdf",
  },
  {
    key: "rework-ai", kind: "course", type: "mini",
    title: "AI-Engineering Fundamentals",
    issuer: "ReWork Academy",
    code: { id: "Mini course 2 hari", en: "2-day mini course" },
    tags: ["AI Engineering"],
    date: { id: "4–5 Juli 2026", en: "July 4–5, 2026" },
    img: "/certificates/rework-ai-engineering.jpg", pdf: "/certificates/rework-ai-engineering.pdf",
  },
];

export const achievementTypes = {
  cert: { id: "Sertifikasi", en: "Certification" },
  competition: { id: "Kompetisi", en: "Competition" },
  committee: { id: "Kepanitiaan", en: "Committee" },
  bootcamp: { id: "Bootcamp", en: "Bootcamp" },
  mini: { id: "Mini course", en: "Mini course" },
};

// Sesuai CV. icon: nama ikon dari devicon.dev. Kalau tidak ada, pakai lucide (nama ikon lucide.dev) + color.
export const skillGroups = {
  web: "Web Development", data: { id: "Data & Database", en: "Data & Databases" }, design: "Design", auto: { id: "Otomasi & AI", en: "Automation & AI" }, tools: "Tools",
  testing: "Software Testing",
  soft: { id: "Soft skill", en: "Soft skills" },
};
export const skills = [
  { name: "Laravel", group: "web", icon: "laravel/laravel-original" },
  { name: "PHP", group: "web", icon: "php/php-original" },
  { name: "HTML", group: "web", icon: "html5/html5-original" },
  { name: "CSS", group: "web", icon: "css3/css3-original" },
  { name: "JavaScript", group: "web", icon: "javascript/javascript-original" },
  { name: "Next.js", group: "web", icon: "nextjs/nextjs-original" },
  { name: "React", group: "web", icon: "react/react-original" },
  { name: "TypeScript", group: "web", icon: "typescript/typescript-original" },
  { name: "Tailwind CSS", group: "web", icon: "tailwindcss/tailwindcss-original" },
  { name: "Python", group: "data", icon: "python/python-original" },
  { name: "MySQL", group: "data", icon: "mysql/mysql-original" },
  { name: "PostgreSQL", group: "data", icon: "postgresql/postgresql-original" },
  { name: "Oracle Database", group: "data", icon: "oracle/oracle-original" },
  { name: "Database Design", group: "data", icon: "", lucide: "Database", color: "#0ea5e9" },
  { name: { id: "Dasar Data Engineering", en: "Data Engineering fundamentals" }, group: "data", icon: "", lucide: "Workflow", color: "#f59e0b" },
  { name: "UI/UX Design", group: "design", icon: "", lucide: "PenTool", color: "#ec4899" },
  { name: "Prototyping", group: "design", icon: "", lucide: "MousePointerClick", color: "#8b5cf6" },
  { name: "Figma", group: "design", icon: "figma/figma-original" },
  { name: "UiPath (RPA)", group: "auto", icon: "", lucide: "Bot", color: "#fa4616" },
  { name: "Google Gemini AI", group: "auto", icon: "", lucide: "Sparkles", color: "#4285f4" },
  { name: "Regex", group: "auto", icon: "", lucide: "Regex", color: "#64748b" },
  { name: "Git", group: "tools", icon: "git/git-original" },
  { name: "GitHub", group: "tools", icon: "github/github-original" },
  { name: "Visual Studio Code", group: "tools", icon: "vscode/vscode-original" },
  { name: "Vercel", group: "tools", icon: "vercel/vercel-original", invert: true },
  { name: "Katalon Studio", group: "testing", icon: "", lucide: "Bug", color: "#22a06b" },
  { name: { id: "Postman (uji API)", en: "Postman (API testing)" }, group: "testing", icon: "postman/postman-original" },
  { name: { id: "Komunikasi", en: "Communication" }, group: "soft", icon: "", lucide: "MessagesSquare", color: "#10b981" },
  { name: { id: "Kerja tim", en: "Teamwork" }, group: "soft", icon: "", lucide: "Users", color: "#6366f1" },
];
export const interests = [
  { id: "Analisis Data", en: "Data Analysis" }, "Machine Learning", "Cyber Security", "Cloud (AWS)",
];

// Proyek. image = gambar sampul kartu. screens = tampilan UI (kind: "phone" atau "web"). team = foto anggota kelompok.
// Semua gambar ada di public/projects.
export const projects = [
  {
    key: "antrekita",
    title: "AntreKita",
    label: { id: "Proyek pribadi · 2026", en: "Personal project · 2026" },
    role: "Full-stack Developer",
    short: {
      id: "Sistem reservasi ruang diskusi Perpustakaan IT Del berbasis web, lengkap dengan asisten AI (Google Gemini) untuk booking.",
      en: "A web reservation system for IT Del Library's discussion rooms, with an AI assistant (Google Gemini) for booking.",
    },
    text: {
      id: [
        "AntreKita (Book Easily, Manage Digitally) adalah sistem reservasi ruang diskusi Perpustakaan Institut Teknologi Del. Mahasiswa bisa mengecek ruang yang kosong dan langsung booking dari HP, tanpa harus datang ke perpustakaan untuk melihat buku catatan.",
        "Mahasiswa melihat jadwal real-time per ruang (slot 30 menit), memilih jam di kalender, lalu mendapat kode booking. Mereka juga bisa booking lewat asisten AI dengan bahasa sehari-hari, misalnya \"ruang buat 5 orang besok jam 2\". AI mencarikan slot lalu menampilkan kartu konfirmasi, dan booking baru tersimpan setelah mahasiswa menekan Konfirmasi. Saat datang, mereka check-in dengan kode/QR yang tertempel di pintu ruangan.",
        "Petugas perpustakaan punya dashboard untuk check-in, booking walk-in, riwayat dengan pencarian dan ekspor CSV, laporan pemakaian dengan ringkasan AI, serta fitur digitalisasi: foto halaman buku booking lama lalu AI membaca tulisan tangannya menjadi tabel untuk direview.",
        "Sistem menjaga aturan secara otomatis: jam layanan, durasi maksimal, jumlah peserta, batas booking aktif, status no-show kalau tidak check-in, dan anti double booking yang dijaga di aplikasi sekaligus di database PostgreSQL. Aku membangun proyek ini sendiri, dari desain sampai deploy di Vercel.",
      ],
      en: [
        "AntreKita (Book Easily, Manage Digitally) is a reservation system for the discussion rooms at Institut Teknologi Del's library. Students can check which rooms are free and book straight from their phone, instead of walking to the library to read the paper logbook.",
        "Students see a real-time schedule per room (30-minute slots), pick times on a calendar and get a booking code. They can also book through an AI assistant in everyday language, e.g. \"a room for 5 people tomorrow at 2\". The AI finds a slot and shows a confirmation card, and the booking is only saved after the student taps Confirm. On arrival they check in with the code/QR posted on the room door.",
        "Library staff get a dashboard for check-ins, walk-in bookings, searchable history with CSV export, usage reports with an AI summary, and a digitization tool: photograph a page of the old booking book and the AI reads the handwriting into a table for review.",
        "The system enforces the rules automatically: opening hours, maximum duration, group size, active-booking limit, no-show status when nobody checks in, and double-booking protection in both the app and the PostgreSQL database. I built it on my own, from design to deployment on Vercel.",
      ],
    },
    features: {
      id: ["Jadwal ruang real-time & booking dari kalender", "Asisten AI booking (Google Gemini, function calling)", "Check-in dengan kode/QR di pintu ruangan", "Dashboard petugas, riwayat & ekspor CSV", "Digitalisasi buku booking dengan AI vision", "Laporan pemakaian + ringkasan AI", "Anti double booking di aplikasi & database"],
      en: ["Real-time room schedule & calendar booking", "AI booking assistant (Google Gemini, function calling)", "Check-in with a code/QR on the room door", "Staff dashboard, history & CSV export", "Booking-book digitization with AI vision", "Usage reports + AI summary", "Double-booking protection in app & database"],
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Gemini AI", "Tailwind CSS"],
    image: "/projects/antrekita-cover.jpg",
    screens: [
      { src: "/projects/antrekita-app-1.png", kind: "phone", caption: { id: "Jadwal & pilih jam (HP)", en: "Schedule & time picker (mobile)" } },
      { src: "/projects/antrekita-app-2.png", kind: "phone", caption: { id: "Booking berhasil", en: "Booking confirmed" } },
      { src: "/projects/antrekita-beranda.png", kind: "web", caption: { id: "Beranda", en: "Home page" } },
      { src: "/projects/antrekita-petugas.png", kind: "web", caption: { id: "Dashboard petugas", en: "Staff dashboard" } },
      { src: "/projects/antrekita-laporan.png", kind: "web", caption: { id: "Laporan pemakaian", en: "Usage report" } },
    ],
    team: [],
    demo: "https://antrekita.vercel.app",
    repo: "https://github.com/MonicaPanjaitan07/antrekita",
  },
  {
    key: "invoiceguard",
    title: "InvoiceGuard",
    label: { id: "Automation Hackathon · 2026", en: "Automation Hackathon · 2026" },
    role: "RPA Developer",
    short: {
      id: "Robot UiPath yang memverifikasi invoice vendor dengan Master PO, tapi keputusan untuk invoice bermasalah tetap di tangan manusia.",
      en: "A UiPath robot that checks vendor invoices against the Master PO, while people still decide on the problematic ones.",
    },
    text: {
      id: [
        "InvoiceGuard adalah robot RPA (Robotic Process Automation) yang aku buat sendiri di UiPath Studio untuk Automation Hackathon dengan tema \"Human in the Lead\".",
        "Masalahnya: staf keuangan biasanya mencocokkan setiap invoice vendor dengan Purchase Order (PO) secara manual, yaitu buka PDF, cari nomor PO di Excel, lalu bandingkan vendor dan totalnya. Cara ini lambat (sekitar 5 menit per invoice) dan rawan terlewat, misalnya invoice duplikat atau harga yang dinaikkan.",
        "Robot membaca semua invoice PDF, mengambil datanya dengan Regex, lalu mencocokkannya dengan Master PO. Invoice yang cocok langsung ditandai Lolos. Invoice yang bermasalah tidak diputuskan oleh robot: robot menampilkan jendela persetujuan, lalu staf memilih Setujui, Tolak, atau Tunda dan menulis catatan.",
        "Semua hasil dan keputusan manusia dicatat ke laporan Excel, dan invoice yang selesai dipindah ke folder arsip. Setiap invoice dibungkus Try Catch, jadi satu file yang rusak tidak menghentikan proses. Robot berjalan tanpa internet, password, maupun API key.",
        "Hasil uji coba dengan 8 invoice: semua 4 masalah tertangkap beserta alasannya. Robot selesai dalam 155 detik, dibanding sekitar 40 menit kalau dikerjakan manual — sekitar 15× lebih cepat, sudah termasuk waktu staf memberi keputusan.",
      ],
      en: [
        "InvoiceGuard is an RPA (Robotic Process Automation) robot I built on my own in UiPath Studio for an Automation Hackathon themed \"Human in the Lead\".",
        "The problem: finance staff usually match every vendor invoice against its Purchase Order (PO) by hand, opening the PDF, finding the PO number in Excel, then comparing vendor and total. It's slow (about 5 minutes per invoice) and easy to miss things like duplicate invoices or inflated prices.",
        "The robot reads every invoice PDF, extracts the data with Regex, and matches it against the Master PO. Matching invoices are marked Passed automatically. Problematic invoices are never decided by the robot: it shows an approval window and the staff member chooses Approve, Reject or Hold and writes a note.",
        "All results and human decisions are written to an Excel report, and processed invoices are moved to an archive folder. Each invoice is wrapped in Try Catch, so one broken file doesn't stop the run. The robot needs no internet, passwords or API keys.",
        "In a test with 8 invoices, all 4 problems were caught with their reasons. The robot finished in 155 seconds versus about 40 minutes by hand — roughly 15× faster, including the time staff spent deciding.",
      ],
    },
    features: {
      id: ["Baca invoice PDF & ekstrak data dengan Regex", "Cocokkan otomatis dengan Master PO (Excel)", "Deteksi duplikat, PO tidak terdaftar, vendor & total berbeda", "Dialog persetujuan manusia: Setujui / Tolak / Tunda + catatan", "Laporan verifikasi Excel & arsip otomatis", "Penanganan error per invoice (Try Catch)", "±15× lebih cepat dari proses manual"],
      en: ["Reads invoice PDFs & extracts data with Regex", "Auto-matches against the Master PO (Excel)", "Detects duplicates, unknown POs, vendor & total mismatches", "Human approval dialog: Approve / Reject / Hold + note", "Excel verification report & automatic archiving", "Per-invoice error handling (Try Catch)", "About 15× faster than the manual process"],
    },
    stack: ["UiPath Studio", "VB.NET", "Regex", "Excel", "PDF"],
    image: "/projects/invoiceguard-cover.jpg",
    screens: [
      { src: "/projects/invoiceguard-studio.png", kind: "web", wide: true, caption: { id: "Workflow Main.xaml di UiPath Studio", en: "Main.xaml workflow in UiPath Studio" } },
      { src: "/projects/invoiceguard-alur-otomasi.png", kind: "web", caption: { id: "Alur: robot memeriksa, manusia memutuskan", en: "Flow: the robot checks, people decide" } },
      { src: "/projects/invoiceguard-ringkasan.png", kind: "web", caption: { id: "Ringkasan otomatis di akhir proses", en: "Automatic summary at the end of a run" } },
      { src: "/projects/invoiceguard-excel.png", kind: "web", wide: true, caption: { id: "Laporan verifikasi Excel (hasil robot)", en: "Excel verification report (robot output)" } },
      { src: "/projects/invoiceguard-dampak.png", kind: "web", wide: true, caption: { id: "Dampak: dari 40 menit menjadi kurang dari 3 menit", en: "Impact: from 40 minutes to under 3 minutes" } },
    ],
    team: [],
    demo: "",
    repo: "https://github.com/MonicaPanjaitan07/InvoiceGuard",
  },
  {
    key: "pardede",
    title: "Pardede Catering App",
    label: { id: "Proyek Akhir · 2026", en: "Final Project · 2026" },
    role: "UI/UX Designer, Developer & Tester",
    short: {
      id: "Aplikasi pemesanan katering online: aplikasi mobile untuk pelanggan dan website admin untuk mengelola semua pesanan.",
      en: "An online catering ordering system: a mobile app for customers and an admin website to manage every order.",
    },
    text: {
      id: [
        "Pardede Catering adalah sistem pemesanan katering secara online. Pelanggan tidak perlu datang atau menelepon — cukup buka aplikasi, pilih menu (nasi box, prasmanan, snack box), lalu pesan.",
        "Aplikasi mobile khusus untuk pelanggan: mereka bisa membuat akun, masuk dengan akun tersebut, melihat menu populer dan terlaris, memesan, membayar, dan mengobrol langsung dengan pihak katering lewat chat real-time.",
        "Di sisi lain, website admin dipakai pihak Pardede Catering untuk mengelola semua pesanan yang masuk — mulai dari memantau status pesanan sampai melihat ringkasan penjualan di dashboard.",
        "Peranku: merancang UI/UX dan prototipe interaktif di Figma, ikut membangun aplikasinya dengan Laravel dan MySQL bersama tim, lalu menguji aplikasinya dengan Katalon Studio supaya fitur-fitur utamanya berjalan dengan benar. Proyek ini kami presentasikan di pameran proyek kampus IT Del.",
      ],
      en: [
        "Pardede Catering is an online catering ordering system. Customers no longer need to visit or call — they open the app, pick a menu (rice boxes, buffet, snack boxes) and order.",
        "The mobile app is for customers only: they can create an account, sign in with it, browse popular and best-selling menus, place orders, pay, and talk to the caterer through real-time chat.",
        "On the other side, the admin website lets Pardede Catering manage every incoming order — from tracking order status to viewing a sales summary on the dashboard.",
        "My role: designing the UI/UX and interactive prototypes in Figma, helping build the app with Laravel and MySQL as part of the team, and testing it with Katalon Studio to make sure the main features worked correctly. We presented it at the IT Del campus project exhibition.",
      ],
    },
    features: {
      id: ["Daftar & masuk akun pelanggan", "Katalog menu per kategori", "Pemesanan & pembayaran", "Chat real-time", "Dashboard admin untuk kelola pesanan"],
      en: ["Customer sign-up & sign-in", "Menu catalog by category", "Ordering & payment", "Real-time chat", "Admin dashboard to manage orders"],
    },
    stack: ["Laravel", "MySQL", "Figma", "Katalon Studio"],
    image: "/projects/pardede-cover.jpg",
    screens: [
      { src: "/projects/pardede-app-1.png", kind: "phone", caption: { id: "Halaman pembuka", en: "Welcome screen" } },
      { src: "/projects/pardede-app-2.png", kind: "phone", caption: { id: "Daftar akun", en: "Sign up" } },
      { src: "/projects/pardede-app-3.png", kind: "phone", caption: { id: "Beranda pelanggan", en: "Customer home" } },
      { src: "/projects/pardede-admin.png", kind: "web", caption: { id: "Login admin (website)", en: "Admin login (website)" } },
    ],
    team: [
      { src: "/projects/pardede-team-1.jpg", caption: { id: "Pameran proyek kampus", en: "Campus project exhibition" } },
      { src: "/projects/pardede-team-2.jpg", caption: { id: "Tim Pardede Catering", en: "The Pardede Catering team" } },
    ],
    demo: "/demo/pardede-catering/login.html",
    repo: "https://github.com/MonicaPanjaitan07/Pardede-Catering-App",
  },
  {
    key: "firman-taylor",
    title: "Web Firman Taylor",
    label: { id: "Proyek Akhir · 2025", en: "Final Project · 2025" },
    role: "UI/UX Designer & Developer",
    short: {
      id: "Website pemesanan jahit online, supaya pelanggan tidak perlu capek datang dan antre di tukang jahit.",
      en: "An online tailoring order website, so customers don't have to travel and queue at the tailor.",
    },
    text: {
      id: [
        "Web Firman Taylor adalah website pemesanan jahitan secara online. Tujuannya memudahkan pelanggan: mereka bisa memesan dari rumah tanpa harus capek pergi dan mengantre di tempat tukang jahit.",
        "Pelanggan bisa membuat pesanan dan memantau status jahitannya, sementara pemilik usaha mengelola daftar pesanan lewat panel admin.",
        "Peranku: merancang tampilan dan prototipe di Figma, lalu membangun fitur pemesanan, pelacakan status pesanan, dan pengelolaan pesanan dengan Laravel, PHP, dan MySQL.",
      ],
      en: [
        "Web Firman Taylor is an online tailoring order website. It makes life easier for customers: they can order from home instead of travelling to the tailor and waiting in line.",
        "Customers place orders and track the status of their tailoring, while the owner manages the order list from an admin panel.",
        "My role: designing the interface and prototype in Figma, then building ordering, order-status tracking and order management with Laravel, PHP and MySQL.",
      ],
    },
    features: {
      id: ["Pemesanan jahit online", "Pelacakan status pesanan", "Panel admin untuk kelola pesanan"],
      en: ["Online tailoring orders", "Order status tracking", "Admin panel to manage orders"],
    },
    stack: ["Laravel", "PHP", "MySQL", "Figma"],
    image: "/projects/firman-cover.jpg",
    screens: [
      { src: "/projects/firman-beranda.png", kind: "web", caption: { id: "Beranda", en: "Home page" } },
      { src: "/projects/firman-tentang.png", kind: "web", caption: { id: "Tentang", en: "About" } },
      { src: "/projects/firman-pemesanan.png", kind: "web", caption: { id: "Halaman pemesanan", en: "Order page" } },
      { src: "/projects/firman-admin-login.png", kind: "web", caption: { id: "Login admin", en: "Admin login" } },
      { src: "/projects/firman-admin-dashboard.png", kind: "web", caption: { id: "Dashboard admin", en: "Admin dashboard" } },
      { src: "/projects/firman-admin-modifikasi.png", kind: "web", caption: { id: "Kelola pesanan (admin)", en: "Manage orders (admin)" } },
    ],
    team: [
      { src: "/projects/firman-taylor-team.jpg", caption: { id: "Tim Web Firman Taylor", en: "The Web Firman Taylor team" } },
      { src: "/projects/firman-taylor-team-2.jpg", caption: { id: "Bersama tim", en: "With the team" } },
    ],
    demo: "/demo/firman-taylor/index.html",
    repo: "https://github.com/MonicaPanjaitan07/web-firman-taylor",
  },
];
