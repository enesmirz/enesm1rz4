// TR / EN. t("Türkçe", "English")
let saved = "tr";
try { saved = localStorage.getItem("lang") || "tr"; } catch {}
export const lang = saved;
export const t = (tr: string, en: string) => (lang === "en" ? en : tr);
document.documentElement.lang = lang;
export function switchLang() {
  try { localStorage.setItem("lang", lang === "tr" ? "en" : "tr"); } catch {}
  location.reload();
}
