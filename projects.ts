// To add a project, copy one block, change the values and give it a unique slug.
// Images live in the main folder: cover: "my-cover.jpg", gallery: ["a.jpg"]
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
export const projects: Project[] = [];
