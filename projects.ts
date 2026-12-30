// To add a project, copy one block, change the values and give it a unique slug.
// Images live in the main folder: cover: "my-cover.jpg", gallery: ["a.jpg"]
export type Project = {
  slug: string; title: string; category: string; year: string;
  type: "Sample" | "Personal concept" | "Experimental study" | "University project" | "Professional work";
  section: "works" | "lab";
  summary: string; details: string; tools: string[];
  cover?: string; gallery: string[];
};
const make = (slug: string, title: string, category: string, section: Project["section"],
  type: Project["type"], summary: string): Project => ({
  slug, title, category, section, type, summary, year: "2026",
  details: "[Describe the brief, your process and what you learned.]",
  tools: ["[Add tools]"], gallery: ["", "", ""],
});
export const projects: Project[] = [
  make("poster-series", "Quiet Signals", "Graphic Design", "works", "Sample", "A sample poster series about city sounds."),
  make("coffee-identity", "Mola", "Branding", "works", "Sample", "A fictional identity for an imagined coffee stop."),
  make("gallery-site", "Room Nine", "Web Design", "works", "Sample", "A sample website for an imaginary gallery."),
  make("water-campaign", "Every Drop", "Digital Campaign", "works", "Sample", "A sample campaign about saving water."),
  make("type-in-motion", "Kinetik", "Motion Design", "works", "Sample", "A sample study of moving letterforms."),
  make("light-study", "Late Light", "Photography", "works", "Sample", "A placeholder photo series on evening light."),
  make("packaging", "Tane", "Packaging", "lab", "Personal concept", "Packaging for a fictional dry-goods brand."),
  make("editorial", "Margin", "Editorial", "lab", "Experimental study", "A magazine layout experiment."),
  make("ui-study", "Slow Scroll", "UI/UX", "lab", "Experimental study", "An interface that encourages slower reading."),
  make("ad-concept", "Look Up", "Advertising", "lab", "Personal concept", "An advertising idea about screen breaks."),
];
