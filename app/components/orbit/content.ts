import type { CSSProperties } from "react";
import type { Language } from "../../locales/translations";

export const destinationsId = [
  {
    name: "Beranda",
    enName: "Home",
    eyebrow: "Perspektif baru",
    title: "Ide yang layak\ndiperbincangkan.",
    description:
      "TEDxUniversitasAndalas adalah tempat berkumpulnya ide-ide yang menggerakkan kita maju. Temukan sudut pandangmu, lalu ikuti ke tempat tak terduga.",
    detail: "Ide independen. Dibagikan secara terbuka.",
    number: "01",
  },
  {
    name: "Tentang",
    enName: "About",
    eyebrow: "Siapa kami",
    title: "Pikiran berbeda.\nSatu ruang bersama.",
    description:
      "TEDxUniversitasAndalas menghadirkan semangat TED ke komunitas kita: panggung lokal untuk rasa ingin tahu, koneksi, and ide yang layak disebarkan.",
    detail: "Acara TEDx yang diselenggarakan secara independen.",
    number: "02",
  },
  {
    name: "Proyek",
    enName: "Projects",
    eyebrow: "Ide dalam gerakan",
    title: "Sebuah pemikiran dapat\nmengubah orbitnya.",
    description:
      "Temukan pembicaraan, kolaborasi, dan eksperimen kreatif yang membawa perspektif baru ke dalam ruangan dan membawanya jauh melampaui itu.",
    detail: "Jelajahi apa yang kita buat bersama.",
    number: "03",
  },
  {
    name: "Layanan",
    enName: "Services",
    eyebrow: "Terlibat langsung",
    title: "Sediakan ruang\nuntuk hal penting.",
    description:
      "Bawa keahlianmu, perspektifmu, atau kemitraanmu. Ide paling menarik menemukan momentumnya saat orang-orang membangun di sekitarnya.",
    detail: "Ada lebih dari satu cara untuk ikut serta.",
    number: "04",
  },
  {
    name: "Jurnal",
    enName: "Journal",
    eyebrow: "Catatan dari orbit",
    title: "Sinyal kecil.\nPertanyaan besar.",
    description:
      "Jurnal tentang momen di balik layar, perspektif segar, dan ide-ide yang masih kita pikirkan setelah lampu menyala.",
    detail: "Tetap penasaran di antara acara.",
    number: "05",
  },
  {
    name: "Kontak",
    enName: "Contact",
    eyebrow: "Mulai percakapan",
    title: "Ide berikutnya\nbisa dimulai di sini.",
    description:
      "Punya pertanyaan, ide kolaborasi, atau gagasan yang terus terngiang? Kami ingin tahu ke mana arahnya.",
    detail: "Hubungi kami dan mari berbincang.",
    number: "06",
  },
] as const;

export const destinationsEn = [
  {
    name: "Home",
    enName: "Home",
    eyebrow: "A new perspective",
    title: "Ideas worth\norbiting around.",
    description:
      "TEDxUniversitasAndalas is a gathering place for ideas that move us forward. Find your point of view, then follow it somewhere unexpected.",
    detail: "Independent ideas. Shared openly.",
    number: "01",
  },
  {
    name: "About",
    enName: "About",
    eyebrow: "Who we are",
    title: "Different minds.\nOne shared space.",
    description:
      "TEDxUniversitasAndalas brings the spirit of TED to our community: a locally organised stage for curiosity, connection, and ideas worth spreading.",
    detail: "An independently organised TEDx event.",
    number: "02",
  },
  {
    name: "Projects",
    enName: "Projects",
    eyebrow: "Ideas in motion",
    title: "A thought can\nchange its orbit.",
    description:
      "Discover the talks, collaborations, and creative experiments that bring new perspectives into the room and carry them far beyond it.",
    detail: "Explore what we're making together.",
    number: "03",
  },
  {
    name: "Services",
    enName: "Services",
    eyebrow: "Get involved",
    title: "Make room\nfor what matters.",
    description:
      "Bring your skills, your perspective, or your partnership. The most interesting ideas find their momentum when people build around them.",
    detail: "There's more than one way to take part.",
    number: "04",
  },
  {
    name: "Journal",
    enName: "Journal",
    eyebrow: "Notes from the orbit",
    title: "Small signals.\nBigger questions.",
    description:
      "A journal of behind-the-scenes moments, fresh perspectives, and the ideas we're still thinking about after the lights come up.",
    detail: "Stay curious between events.",
    number: "05",
  },
  {
    name: "Contact",
    enName: "Contact",
    eyebrow: "Start a conversation",
    title: "The next idea\ncould start here.",
    description:
      "Have a question, a collaboration in mind, or an idea you can't stop thinking about? We'd love to hear where it might lead.",
    detail: "Reach out and let's get talking.",
    number: "06",
  },
] as const;

// Backward compatibility export for components expecting `destinations`
export const destinations = destinationsEn;

export function getDestinations(lang: Language) {
  return lang === "id" ? destinationsId : destinationsEn;
}

export type DestinationIndex = number;

export type CSSOrbitProperties = CSSProperties & {
  "--orbit-radius": string;
  "--orbit-speed": string;
  "--orbit-angle": string;
};
