export type Language = 'id' | 'en';

export const translations = {
  id: {
    // General
    getReady: "Bersiap",
    getReadyPrompt: "Tampilkan tombol Siap",
    comingSoonTitle: "Segera",
    comingSoonSubtitle: "Sesuatu yang menarik sedang dalam perjalanan.",
    backToHome: "Kembali ke Beranda",
    orbitalNavigation: "Navigasi orbital",
    selectedCoordinate: "KOORDINAT TERPILIH",
    explore: "Jelajahi",
    showDetails: "tampilkan detail",

    // Header
    spaceForIdeas: "RUANG UNTUK IDE",
    getInTouch: "Hubungi kami",

    // Hero
    ideasWorthSpreading: "IDE YANG LAYAK DISEBARKAN",
    heroTitleLine1: "Sudut pandang",
    heroTitleSpan: "yang berbeda.",
    heroIntroLine1: "Ruang bagi ide untuk menemukan orbitnya.",
    heroIntroLine2: "Temukan milikmu di rasi bintang.",
    scrollToExplore: "GULIR UNTUK MENJELAJAHI",
    ideaConstellation: "RASI BINTANG IDE",

    // Destinations (About, Projects, Services, Journal, Contact)
    aboutEyebrow: "/ ASAL USUL",
    aboutTitle: "Ide bermula\n<em>dari sebuah pertanyaan.</em>",
    aboutDesc: "TEDxUniversitasAndalas adalah acara TEDx independen. Kami mempertemukan orang-orang untuk berbagi ide, memicu percakapan bermakna, dan melihat hal-hal familiar dari sudut pandang baru.",
    aboutLink: "Temui rasi bintang <span>↗</span>",

    projectsEyebrow: "/ DALAM GERAKAN",
    projectsTitle: "Ide tidak\n<em>berdiam diri.</em>",
    projectsDesc: "Pembicaraan, proyek, dan kolaborasi membawa ide melampaui panggung. Masing-masing adalah undangan untuk melihat lebih dekat, berpikir berbeda, and menjaga percakapan terus berlanjut.",
    projectsLink: "Temukan tempatmu <span>↗</span>",

    servicesEyebrow: "/ ORBITMU",
    servicesTitle: "Bawa apa yang\n<em>hanya kamu miliki.</em>",
    servicesDesc: "Setiap sudut pandang penting. Bergabunglah dengan tim, bagikan keahlianmu, atau jadilah mitra dalam menciptakan platform di mana ide dapat terbentuk.",
    servicesLink: "Mulai percakapan <span>↗</span>",

    journalEyebrow: "/ CATATAN LAPANGAN",
    journalTitle: "Tetaplah bersama\n<em>pertanyaannya.</em>",
    journalDesc: "Kumpulan cerita, pengamatan, dan ide yang kami bawa bersama kami. Percakapan terbaik tidak berakhir saat acara selesai.",
    journalLink: "Tetap terhubung <span>↗</span>",

    contactEyebrow: "/ LANGKAH BERIKUTNYA",
    contactTitle: "Mari kita lihat\n<em>kemana arahnya.</em>",
    contactDesc: "Punya ide, pertanyaan, atau kolaborasi yang ingin dibahas? Hal menarik berikutnya dimulai dari sebuah percakapan.",

    // Footer
    footerEyebrow: "IDE BERIKUTNYA DIMULAI DI SINI",
    footerTitle1: "MARI",
    footerTitle2: "CIPTAKAN",
    footerTitle3: "SESUATU YANG",
    footerTitleAccent: "LUAR BIASA.",
    footerSupporting: "Punya ide, proyek, atau peluang? Mari wujudkan bersama.",
    exploreHeader: "JELAJAHI",
    findUsHeader: "TEMUKAN KAMI",
    home: "Beranda",
    about: "Tentang",
    projects: "Proyek",
    services: "Layanan",
    journal: "Jurnal",
    contact: "Kontak",
  },
  en: {
    // General
    getReady: "Get Ready",
    getReadyPrompt: "Show Get Ready button",
    comingSoonTitle: "Coming Soon",
    comingSoonSubtitle: "Something exciting is on the way.",
    backToHome: "Back to Home",
    orbitalNavigation: "Orbital navigation",
    selectedCoordinate: "SELECTED COORDINATE",
    explore: "Explore",
    showDetails: "show details",

    // Header
    spaceForIdeas: "A SPACE FOR IDEAS",
    getInTouch: "Get in touch",

    // Hero
    ideasWorthSpreading: "IDEAS WORTH SPREADING",
    heroTitleLine1: "A different",
    heroTitleSpan: "point of view.",
    heroIntroLine1: "A space for ideas to find their orbit.",
    heroIntroLine2: "Find yours in the constellation.",
    scrollToExplore: "SCROLL TO EXPLORE",
    ideaConstellation: "THE IDEA CONSTELLATION",

    // Destinations
    aboutEyebrow: "/ THE ORIGIN",
    aboutTitle: "Ideas begin\n<em>with a question.</em>",
    aboutDesc: "TEDxUniversitasAndalas is an independently organised TEDx event. We bring people together to share ideas, spark meaningful conversations, and see familiar things from a new angle.",
    aboutLink: "Meet the constellation <span>↗</span>",

    projectsEyebrow: "/ IN MOTION",
    projectsTitle: "Ideas don't\n<em>stay still.</em>",
    projectsDesc: "Talks, projects, and collaborations move ideas beyond the stage. Each one is an invitation to look closer, think differently, and keep the conversation going.",
    projectsLink: "Find your place <span>↗</span>",

    servicesEyebrow: "/ YOUR ORBIT",
    servicesTitle: "Bring what\n<em>only you can.</em>",
    servicesDesc: "Every perspective matters. Join the team, share your expertise, or become a partner in creating a platform where ideas can take shape.",
    servicesLink: "Start a conversation <span>↗</span>",

    journalEyebrow: "/ FIELD NOTES",
    journalTitle: "Stay with\n<em>the question.</em>",
    journalDesc: "A collection of stories, observations, and ideas we're carrying with us. The best conversations don't end when the event does.",
    journalLink: "Keep in touch <span>↗</span>",

    contactEyebrow: "/ YOUR NEXT MOVE",
    contactTitle: "Let's see\n<em>where it goes.</em>",
    contactDesc: "Have an idea, a question, or a collaboration in mind? The next interesting thing starts with a conversation.",

    // Footer
    footerEyebrow: "THE NEXT IDEA STARTS HERE",
    footerTitle1: "LET'S",
    footerTitle2: "CREATE",
    footerTitle3: "SOMETHING",
    footerTitleAccent: "EXTRAORDINARY.",
    footerSupporting: "Have an idea, a project, or an opportunity? Let's make it happen.",
    exploreHeader: "EXPLORE",
    findUsHeader: "FIND US ELSEWHERE",
    home: "Home",
    about: "About",
    projects: "Projects",
    services: "Services",
    journal: "Journal",
    contact: "Contact",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;
