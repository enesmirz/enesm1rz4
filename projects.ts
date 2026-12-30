// To add a project, copy one block, change the values and give it a unique slug.
// Images live in the main folder: cover: "my-cover.jpg", gallery: ["a.jpg"]
import { t } from "./lang";

export type Project = {
  slug: string; title: string; category: string; year: string;
  type: "Sample" | "Personal concept" | "Experimental study" | "University project" | "Professional work";
  section: "works" | "lab";
  summary: string; details: string; tools: string[];
  cover?: string; gallery: string[];
};
// Proje eklemek için aşağıdaki örneği köşeli parantezlerin içine kopyalayın:
// { slug: "afis-1", title: "Proje adı", category: "Graphic Design", year: "2026", type: "University project",
//   section: "works", summary: "Kısa açıklama", details: "Uzun açıklama", tools: ["Photoshop"],
//   cover: "afis.jpg", gallery: [] },
const soon = t("Konsept, yakında.", "Concept, coming soon.");
export const projects: Project[] = [
  { slug: "editoryal-afis", title: t("Editoryal Afiş ve Tipografi", "Editorial Poster and Typography"), category: t("Grafik ve Kimlik", "Graphic and Identity"), year: "2026", type: "Personal concept", section: "lab",
    summary: t("Sadelik ve tipografik denge üzerine kurgulanan kişisel afiş çalışması.", "A personal poster study built on simplicity and typographic balance."),
    details: `${t("Sadelik ve tipografik denge üzerine kurgulanan kişisel afiş çalışması. Gerçek çalışma görselleri eklendiğinde bu kart güncellenecektir.", "A personal poster study built on simplicity and typographic balance. This card will be updated once the real artwork is added.")} ${soon}`,
    tools: ["Adobe Illustrator", "Adobe Photoshop"], gallery: [] },
  { slug: "kurgusal-marka", title: t("Kurgusal Marka Kimliği", "Fictional Brand Identity"), category: t("Grafik ve Kimlik", "Graphic and Identity"), year: "2026", type: "Personal concept", section: "lab",
    summary: t("Logo, renk paleti ve kurumsal kimlik bütünlüğü için deneysel çalışma alanı.", "An experimental space for logo, colour palette and identity consistency."),
    details: `${t("Logo tasarımı, renk paleti ve kurumsal kimlik bütünlüğü için ayrılmış deneysel çalışma alanı.", "An experimental space set aside for logo design, colour palette and identity consistency.")} ${soon}`,
    tools: ["Adobe Illustrator", "Canva"], gallery: [] },
  { slug: "ai-web-arayuzu", title: t("Yapay Zeka Destekli Web Arayüzü", "AI-assisted Web Interface"), category: t("Web Tasarımı", "Web Design"), year: "2026", type: "Personal concept", section: "lab",
    summary: t("Temiz grid yapısına ve kullanıcı dostu akışlara odaklanan web konsepti.", "A web concept focused on clean grids and friendly user flows."),
    details: `${t("Kullanıcı dostu akışlara ve temiz grid yapısına odaklanan modern web tasarım konsepti.", "A modern web design concept focused on user-friendly flows and a clean grid.")} ${soon}`,
    tools: ["Adobe Photoshop", "Canva"], gallery: [] },
  { slug: "video-kurgu-reels", title: t("Kısa Video Kurgu ve Reels", "Short Video Edits and Reels"), category: t("Motion ve Video", "Motion and Video"), year: "2026", type: "Personal concept", section: "lab",
    summary: t("Ritim, sade geçişler ve dinamik tipografiyle video düzenleme çalışmaları.", "Video edits built on rhythm, simple transitions and dynamic type."),
    details: `${t("Ritim, geçiş sadeliği ve dinamik tipografi ile hazırlanacak video düzenleme çalışmalarının sergileneceği alan.", "The space where video editing work with rhythm, simple transitions and dynamic typography will be shown.")} ${soon}`,
    tools: ["CapCut"], gallery: [] },
  { slug: "3d-ai-deneyleri", title: t("3D Form ve AI Deneyleri", "3D Form and AI Experiments"), category: t("Yapay Zeka ve 3D", "AI and 3D"), year: "2026", type: "Experimental study", section: "lab",
    summary: t("Üç boyutlu çizim ve yapay zeka destekli uygulama/oyun arayüzü prototipleri.", "Three-dimensional drawing and prototypes of AI-assisted app and game interfaces."),
    details: `${t("Üç boyutlu çizim ve yapay zeka destekli uygulama/oyun arayüzü prototipleri için ayrılmış arşiv kartı.", "An archive card set aside for 3D drawing and AI-assisted app and game interface prototypes.")} ${soon}`,
    tools: ["Adobe Photoshop", "Adobe Illustrator"], gallery: [] },
  { slug: "gorsel-gunluk", title: t("Görsel Günlük ve Fotoğraf", "Visual Journal and Photography"), category: t("Fotoğraf", "Photography"), year: "2026", type: "Personal concept", section: "lab",
    summary: t("Işık, gölge ve mimari sadeliğe odaklanan kişisel fotoğraf seçkisi.", "A personal photo selection about light, shadow and architectural simplicity."),
    details: `${t("Işık, gölge ve mimari sadeliği odağına alan kişisel fotoğraf seçkisi alanı.", "A space for a personal selection of photographs centred on light, shadow and architectural simplicity.")} ${soon}`,
    tools: ["Adobe Photoshop"], gallery: [] },
];
