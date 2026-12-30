import { t } from "./lang";

export const site = {
  name: "Enes Mirza Bozan",
  role: t("Görsel İletişim Tasarımı Öğrencisi", "Visual Communication Design Student"),
  greeting: t("Merhaba, ben Enes.", "Hi, I’m Enes."),
  tagline: t("Fikirleri tasarıma, tasarımı deneyime dönüştürüyorum.", "I turn ideas into design, and design into experience."),
  motto: t("Sadelik ve Estetik.", "Simplicity and Aesthetics."),
  location: t("Düzce / Türkiye", "Düzce / Türkiye"),
  email: "enesmirzabozan@gmail.com",
  socials: [
    { label: "Instagram", handle: "@enesm1rz4", url: "https://www.instagram.com/enesm1rz4/" },
    { label: "LinkedIn", handle: "LinkedIn", url: "https://www.linkedin.com/in/enes-mirza-bozan-55057122b/" },
  ],
};
// Logo files live in the main folder (cut from the logo set).
export const logos = {
  illustrator: "logo-illustrator.png", photoshop: "logo-photoshop.png", capcut: "logo-capcut.png", canva: "logo-canva.png",
  claude: "logo-claude.png", chatgpt: "logo-chatgpt.png", gemini: "logo-gemini.png", gmail: "logo-gmail.png",
  instagram: "logo-instagram.png", linkedin: "logo-linkedin.png", duzce: "logo-duzce.png", cahit: "logo-cahit.png",
};
export const tools = [
  { label: "Illustrator", logo: logos.illustrator }, { label: "Photoshop", logo: logos.photoshop },
  { label: "Canva", logo: logos.canva }, { label: "CapCut", logo: logos.capcut },
];
export const aiTools = [
  { label: "Gemini", logo: logos.gemini }, { label: "ChatGPT", logo: logos.chatgpt }, { label: "Claude", logo: logos.claude },
];
export const focus = [
  [t("Yapay Zeka Destekli Web", "AI-assisted web"), t("Modern arayüz ve etkileşimli web tasarımları.", "Modern interfaces and interactive web design.")],
  [t("Logo, Afiş ve Kurumsal Kimlik", "Logo, poster and identity"), t("Marka bütünlüğü ve baskı/dijital tasarım.", "Brand consistency across print and digital.")],
  [t("3 Boyutlu Çizim", "3D drawing"), t("Üç boyutlu form, sahne ve obje çalışmaları.", "Three-dimensional forms, scenes and objects.")],
  [t("Video Editleme ve Çekim", "Video editing and filming"), t("Video kurgu ve temel çekim teknikleri.", "Video editing and basic filming techniques.")],
  [t("Görsel Düzenleme ve Fotoğraf", "Image editing and photography"), t("Renk, ışık ve kompozisyon odaklı düzenleme.", "Editing built around colour, light and composition.")],
  [t("Sosyal Medya ve Reklam", "Social media and advertising"), t("Reklamcılık, Meta Reklam ve Google Ads.", "Advertising, Meta Ads and Google Ads.")],
  [t("AI Uygulama ve Oyun Tasarımı", "AI app and game design"), t("Yapay zeka destekli dijital deneyim prototipleri.", "Prototypes of AI-assisted digital experiences.")],
];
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
  { group: t("Düzce Üniversitesi", "Düzce University"), logo: logos.duzce, years: "2025–2029", text: t("Görsel İletişim Tasarımı, öğrenci (2. sınıf)", "Visual Communication Design, student (2nd year)") },
  { group: "Cahit Elginkan Anadolu Lisesi", logo: logos.cahit, years: "2020–2024", text: t("Lise eğitimi", "High school") },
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
