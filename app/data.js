// musik latar: bagian setelah youtu.be/ di tautan video
export const music = { youtubeId: "BLJ_o7urUVc", title: "Harvest Moon: Back to Nature, main theme" };

export const profile = {
  name: "Rizqi Ar Rasyid",
  handle: "Rizqi",
  eyebrow: { en: "Informatics Engineering · ITS", id: "Teknik Informatika · ITS" },
  greeting: { en: "Hi, I'm", id: "Hai, saya" },
  intro: {
    en: "Informatics Engineering student focused on web development, Artificial Intelligence, and data analytics.",
    id: "Mahasiswa Teknik Informatika yang fokus pada pengembangan web, kecerdasan buatan, dan analisis data.",
  },
};

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rizqi1580/" },
  { label: "GitHub", href: "https://github.com/Rizqi1580" },
  { label: "Instagram", href: "https://www.instagram.com/rizqiarr_15/" },
];

export const about = [
  {
    en: "I am an Informatics Engineering student at Institut Teknologi Sepuluh Nopember with strong curiosity and a growth mindset. I enjoy turning ideas into digital products and using data to make better decisions.",
    id: "Saya mahasiswa Teknik Informatika di Institut Teknologi Sepuluh Nopember dengan rasa ingin tahu yang tinggi dan growth mindset. Saya senang mengubah ide menjadi produk digital dan memakai data untuk mengambil keputusan yang lebih baik.",
  },
  {
    en: "Beyond technical work, I value communication, teamwork, and leadership through student organizations and project coordination.",
    id: "Di luar hal teknis, saya menjunjung komunikasi, kerja tim, dan kepemimpinan melalui organisasi mahasiswa dan koordinasi proyek.",
  },
];

export const focus = [
  {
    stage: { en: "Seed", id: "Benih" },
    icon: "seed",
    tool: "sekop",
    title: { en: "Web development", id: "Pengembangan web" },
    text: {
      en: "Backend work in PHP and Laravel, and web apps built with Next.js and Nest.js.",
      id: "Backend dengan PHP dan Laravel, serta aplikasi web dengan Next.js dan Nest.js.",
    },
    tools: ["PHP", "Laravel", "JavaScript", "Next.js", "Nest.js", "Git"],
  },
  {
    stage: { en: "Sprout", id: "Tunas" },
    icon: "sprout",
    tool: "gembor",
    title: { en: "Data & AI", id: "Data & AI" },
    text: {
      en: "Predictive modeling with Random Forest, and a growing interest in AI and data analytics.",
      id: "Pemodelan prediktif dengan Random Forest, dan minat yang terus tumbuh pada AI dan analisis data.",
    },
    tools: ["Machine Learning", "Random Forest", "Data Analysis"],
  },
  {
    stage: { en: "Harvest", id: "Panen" },
    icon: "harvest",
    tool: "sabit",
    title: { en: "Games & systems", id: "Game & sistem" },
    text: {
      en: "A Java Tetris built on OOP principles, and a client-server multiplayer game with email notifications.",
      id: "Tetris di Java dengan prinsip OOP, dan game multiplayer client-server dengan notifikasi email.",
    },
    tools: ["Java", "OOP", "Client-server", "SMTP"],
  },
];

export const softSkills = [
  { en: "Leadership", id: "Kepemimpinan" },
  { en: "Teamwork", id: "Kerja tim" },
  { en: "Communication", id: "Komunikasi" },
  { en: "Project coordination", id: "Koordinasi proyek" },
];

// crop: gambar tanaman di ladang (cabai, jagung, kopi, padi, labu, tunas, benih)
// image: screenshot di public/, contoh "/projects/todo.png"
export const featured = {
  title: "Electricity Demand Prediction",
  crop: "padi",
  icon: "data",
  tag: { en: "Featured · Data science", id: "Unggulan · Data science" },
  heading: { en: "Predicting electricity demand", id: "Memprediksi kebutuhan listrik" },
  description: {
    en: "Predictive analysis of electricity demand using Random Forest and feature-driven modeling.",
    id: "Analisis prediktif kebutuhan listrik menggunakan Random Forest dan pemodelan berbasis fitur.",
  },
  facts: [
    { label: { en: "Model", id: "Model" }, value: "Random Forest", note: { en: "machine learning", id: "machine learning" } },
    { label: { en: "Approach", id: "Pendekatan" }, value: { en: "Feature-driven", id: "Berbasis fitur" }, note: { en: "modeling", id: "pemodelan" } },
  ],
  link: "https://medium.com/@rizqiarrasyid08/predictive-analysis-on-electricity-demand-75566131b02c",
  linkLabel: { en: "Read the write-up", id: "Baca tulisannya" },
  image: null,
};

// demo: link web live (opsional), repo: link GitHub
export const projects = [
  {
    title: "To do list web",
    crop: "cabai",
    icon: "web",
    category: { en: "Web app", id: "Aplikasi web" },
    tech: "Next.js · Nest.js",
    description: {
      en: "A to-do list web application built with Next.js and Nest.js for the Framework Programming final project.",
      id: "Aplikasi web to-do list dengan Next.js dan Nest.js untuk final project mata kuliah Pemrograman Berbasis Kerangka Kerja.",
    },
    demo: "https://to-do-list-web-inky.vercel.app/",
    repo: "https://github.com/Rizqi1580/to-do-list-web",
    image: null,
  },
  {
    title: "Multiplayer Rock-Paper-Scissors",
    crop: "jagung",
    icon: "game",
    category: { en: "Game & networking", id: "Game & jaringan" },
    tech: "Client-server · SMTP",
    description: {
      en: "A client-server multiplayer game that uses SMTP integration to send game email notifications.",
      id: "Game multiplayer client-server yang memakai integrasi SMTP untuk mengirim notifikasi permainan lewat email.",
    },
    repo: "https://github.com/Rizqi1580/rps-multiplayer",
    image: null,
  },
  {
    title: "PlastiCraft",
    crop: "kopi",
    icon: "web",
    category: { en: "Website", id: "Website" },
    tech: "Next.js",
    description: {
      en: "A recycled crafts website built with Next.js to promote sustainable and creative products.",
      id: "Website kerajinan daur ulang dengan Next.js untuk mempromosikan produk yang kreatif dan berkelanjutan.",
    },
    demo: "https://plasti-craft.vercel.app/",
    repo: "https://github.com/tamamfb/PlastiCraft",
    image: null,
  },
  {
    title: "Tetris",
    crop: "labu",
    icon: "game",
    category: { en: "Desktop game", id: "Game desktop" },
    tech: "Java · OOP",
    description: {
      en: "A Tetris game with a GUI, written in Java using object-oriented design principles.",
      id: "Game Tetris dengan GUI, ditulis dengan Java menggunakan prinsip desain berorientasi objek.",
    },
    repo: "https://github.com/Rizqi1580/FinalProjectPBO-Tetris",
    image: null,
  },
];

export const experiences = [
  {
    role: { en: "Programming Teacher", id: "Pengajar Pemrograman" },
    organization: "Timedoor Academy",
    period: "Apr 2026 – Present",
    highlights: [
      {
        en: "Teach programming to kids and teens using Python, JavaScript, Vue.js, Construct 3, PictoBlox, and Roblox Studio.",
        id: "Mengajar pemrograman untuk anak dan remaja menggunakan Python, JavaScript, Vue.js, Construct 3, PictoBlox, dan Roblox Studio.",
      },
      {
        en: "Deliver an introductory machine learning course covering data preprocessing, classification models, model evaluation, and deployment.",
        id: "Membawakan kelas pengantar machine learning yang mencakup data preprocessing, model klasifikasi, evaluasi model, dan deployment.",
      },
      {
        en: "Adapt lesson materials to each student's level and guide them through hands-on coding projects.",
        id: "Menyesuaikan materi dengan level tiap siswa dan membimbing mereka mengerjakan proyek coding secara langsung.",
      },
    ],
  },
  {
    role: { en: "AI Engineer (Capstone Project)", id: "AI Engineer (Capstone Project)" },
    organization: "PT Petrokimia Gresik",
    period: "Feb 2026 – Jun 2026",
    highlights: [
      {
        en: "Developed a real-time head counting system for CCTV footage using deep learning-based object detection.",
        id: "Mengembangkan sistem penghitung kepala real-time untuk rekaman CCTV menggunakan object detection berbasis deep learning.",
      },
      {
        en: "Trained and evaluated computer vision models for detecting people in crowded scenes.",
        id: "Melatih dan mengevaluasi model computer vision untuk mendeteksi orang di kerumunan.",
      },
      {
        en: "Optimized the inference pipeline for real-time video processing and collaborated with the company to align the system with operational needs.",
        id: "Mengoptimalkan pipeline inferensi untuk pemrosesan video real-time dan berkolaborasi dengan perusahaan agar sistem sesuai kebutuhan operasional.",
      },
    ],
  },
  {
    role: { en: "Web Developer Intern", id: "Magang Web Developer" },
    organization: "PT Aptikma Teknologi Indonesia",
    period: "2025 – 2026",
    highlights: [
      {
        en: "Worked as a Backend Developer in the development of company projects using PHP and the Laravel framework.",
        id: "Bekerja sebagai Backend Developer dalam pengembangan proyek perusahaan menggunakan PHP dan framework Laravel.",
      },
      {
        en: "Used GitLab for version control, collaboration, and code management.",
        id: "Memakai GitLab untuk version control, kolaborasi, dan pengelolaan kode.",
      },
      {
        en: "Collaborated with team members to implement features based on project requirements.",
        id: "Berkolaborasi dengan tim untuk mengimplementasikan fitur sesuai kebutuhan proyek.",
      },
    ],
  },
  {
    role: { en: "Vice Project Officer Internal", id: "Wakil Ketua Pelaksana Internal" },
    organization: "Schematics ITS 2025",
    period: "2025",
    highlights: [
      { en: "Managed the divisions within the committee.", id: "Mengelola divisi-divisi di dalam kepanitiaan." },
      { en: "Ensured that the event ran according to plan.", id: "Memastikan acara berjalan sesuai rencana." },
      {
        en: "Responsible for internal matters in all preparations and implementation of Schematics events.",
        id: "Bertanggung jawab atas urusan internal dalam seluruh persiapan dan pelaksanaan acara Schematics.",
      },
    ],
  },
  {
    role: { en: "Staff of Student Resource Development", id: "Staf Pengembangan Sumber Daya Mahasiswa" },
    organization: "HMTC ITS 2025",
    period: "Feb 2025 – Feb 2026",
    highlights: [
      {
        en: "Welcomed new students to the ITS Department of Informatics Engineering.",
        id: "Menyambut mahasiswa baru Departemen Teknik Informatika ITS.",
      },
      { en: "Trained students' organizational skills.", id: "Melatih kemampuan berorganisasi mahasiswa." },
      { en: "Nurtured the potential of individual students.", id: "Mengembangkan potensi tiap mahasiswa." },
    ],
  },
  {
    role: { en: "Head of Consumption Subdivision", id: "Kepala Subdivisi Konsumsi" },
    organization: "INI LHO ITS! 2025",
    period: "2024 – 2025",
    highlights: [
      { en: "Created a consumption distribution flow concept.", id: "Membuat konsep alur distribusi konsumsi." },
      { en: "Responsible for event consumption distribution.", id: "Bertanggung jawab atas distribusi konsumsi acara." },
    ],
  },
  {
    role: { en: "Staff of Data Management", id: "Staf Manajemen Data" },
    organization: "Schematics ITS 2025",
    period: "2024",
    highlights: [
      { en: "Processed contest entrant data.", id: "Mengolah data peserta lomba." },
      { en: "Became a liaison officer for contest participants.", id: "Menjadi liaison officer untuk peserta lomba." },
      {
        en: "Created certificates for the committee and participants.",
        id: "Membuat sertifikat untuk panitia dan peserta.",
      },
    ],
  },
  {
    role: { en: "Chief Marketing Officer", id: "Chief Marketing Officer" },
    organization: "ANJEMIN ITS",
    period: "2024",
    highlights: [
      {
        en: "Anjemin's Instagram reached 12,448 accounts, garnered impressions on 42,377 accounts, generated 2,349 content interactions and 1,502 reel interactions, recorded 3,384 profile activities, and had 3,369 profile visitors.",
        id: "Instagram Anjemin menjangkau 12.448 akun, mendapat impresi dari 42.377 akun, menghasilkan 2.349 interaksi konten dan 1.502 interaksi reels, mencatat 3.384 aktivitas profil, dan dikunjungi 3.369 pengunjung profil.",
      },
      { en: "Achieved a total of 41,502+ views on Anjemin's TikTok.", id: "Meraih total 41.502+ views di TikTok Anjemin." },
      {
        en: "Reached 8 campuses in Indonesia during the Anjemin campus roadshow event.",
        id: "Menjangkau 8 kampus di Indonesia lewat acara roadshow kampus Anjemin.",
      },
    ],
  },
  {
    role: { en: "Lab Based Education", id: "Lab Based Education" },
    organization: "Intelligent Information Management Lab",
    period: "2024",
    highlights: [
      {
        en: "Learned how to manage and model data using machine learning and deep learning, and analyze it as needed.",
        id: "Belajar mengelola dan memodelkan data menggunakan machine learning dan deep learning, serta menganalisisnya sesuai kebutuhan.",
      },
    ],
  },
];

export const education = [
  {
    major: { en: "Informatics Engineering", id: "Teknik Informatika" },
    institution: "Institut Teknologi Sepuluh Nopember",
    period: { en: "2023 – Present", id: "2023 – Sekarang" },
  },
  {
    major: { en: "Science", id: "IPA" },
    institution: "MAN 2 Kota Malang",
    period: { en: "2020 – 2023", id: "2020 – 2023" },
  },
];
