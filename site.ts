import { t } from "./lang";

export const site = {
  name: "Enes Mirza Bozan",
  role: t("Görsel İletişim Tasarımı Öğrencisi", "Visual Communication Design Student"),
  location: t("Türkiye", "Türkiye"),
  email: "enesmirzabozan@gmail.com",
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/enesm1rz4/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/enes-mirza-bozan-55057122b/" },
  ],
};
export const about = {
  intro: t("Düzce Üniversitesi’nde Görsel İletişim Tasarımı okuyorum.", "I study Visual Communication Design at Düzce University."),
  sections: [
    [t("Tasarım anlayışım", "Design philosophy"), t("Sadelik ve estetik.", "Simplicity and aesthetics.")],
    [t("Şu sıralar", "Learning now"), t("Yapay zeka destekli web tasarımı.", "AI-assisted web design.")],
    [t("Programlar", "Software"), "Adobe Illustrator, Adobe Photoshop, Canva, CapCut"],
    [t("Tasarım", "Design"), t("Logo, afiş, kurumsal kimlik, görsel düzenleme, 3 boyutlu çizim", "Logos, posters, corporate identity, image editing, 3D drawing")],
    [t("Fotoğraf ve video", "Photo and video"), t("Fotoğrafçılık, video çekim teknikleri, video editleme", "Photography, filming techniques, video editing")],
    [t("Dijital pazarlama", "Digital marketing"), t("Sosyal medya, reklamcılık, Meta Reklamları, Google Ads", "Social media, advertising, Meta Ads, Google Ads")],
    [t("Yapay zeka", "AI"), t("Yapay zeka destekli uygulama ve oyun tasarımı", "AI-assisted app and game design")],
  ],
};
export const timeline = [
  { group: t("Düzce Üniversitesi", "Düzce University"), text: t("Görsel İletişim Tasarımı, 2025–2029", "Visual Communication Design, 2025–2029") },
  { group: "Cahit Elginkan Anadolu Lisesi", text: "2020–2024" },
];
// Put photos in the main folder and set image: "photo.jpg"
export const journal: { title: string; note: string; image?: string }[] = [
  { title: "Photographs", note: "[Your own photos]" },
  { title: "Daily inspiration", note: "[Something you noticed today]" },
  { title: "Visual references", note: "[What it is and who made it]" },
  { title: "Creative process", note: "[Sketches and drafts]" },
  { title: "Personal interests", note: "[Outside design]" },
  { title: "From social media", note: "[A post worth keeping]" },
];
