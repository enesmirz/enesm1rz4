import { Box, Camera, Clapperboard, GalleryVertical, Globe, Image as ImageIcon, Instagram, Linkedin, Mail, Megaphone, Palette, PenTool, Shapes, Sparkles } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Gallery, Grid, Links, Media } from "./components";
import { about, journal, site, timeline } from "./site";
import { t } from "./lang";
import { projects } from "./projects";

const works = projects.filter((p) => p.section === "works");
const lab = projects.filter((p) => p.section === "lab");

function useMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} — ${site.name}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}

function Page({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  useMeta(title, intro);
  return (
    <div className="wrap py-20 md:py-28">
      <h1 className="display">{title}</h1>
      <p className="lead mb-16 mt-6 text-muted">{intro}</p>
      {children}
    </div>
  );
}

const cats = [
  [Shapes, "Logo", t("Logo ve kurumsal kimlik", "Logo and identity"), t("Markalara kimlik kazandıran işaretler.", "Marks that give a brand its identity.")],
  [GalleryVertical, "Poster", t("Afiş", "Poster"), t("Tek bakışta anlatan afişler.", "Posters that say it at a glance.")],
  [Camera, "Photo", t("Fotoğraf", "Photography"), t("Işığı ve anı yakalayan kareler.", "Frames that catch light and the moment.")],
  [Clapperboard, "Video", "Video", t("Çekim ve kurguyla hareket eden hikâyeler.", "Stories in motion, shot and edited.")],
  [Box, "3D", t("3B Çizim", "3D"), t("Üç boyutlu çizimler ve modeller.", "Three-dimensional drawings and models.")],
  [Globe, "Web", t("Web Tasarımı", "Web design"), t("Sade ve estetik web siteleri.", "Simple, well-made websites.")],
  [Sparkles, "AI", t("Yapay Zeka", "AI design"), t("Yapay zeka destekli uygulama ve oyun tasarımları.", "AI-assisted app and game designs.")],
  [Megaphone, "Ads", t("Reklam", "Advertising"), t("Sosyal medya, Meta ve Google reklamları.", "Social media, Meta and Google ads.")],
] as const;
const software = [[PenTool, "Illustrator"], [ImageIcon, "Photoshop"], [Palette, "Canva"], [Clapperboard, "CapCut"]] as const;
const contacts = [
  [Instagram, "Instagram", site.socials[0].url, "text-[#d62976]"],
  [Linkedin, "LinkedIn", site.socials[1].url, "text-[#0a66c2]"],
  [Mail, t("E-posta gönder", "Send an email"), `mailto:${site.email}`, "text-[#34c759]"],
] as const;

export function Home() {
  useMeta("Portfolio", site.role);
  return (
    <div className="p-3">
      <section className="tile bg-black text-white" style={{ minHeight: "36rem" }}>
        <h1 className="display">{site.name}</h1>
        <p className="mt-5 text-2xl">{t("Fikirleri tasarıma, tasarımı deneyime dönüştürüyorum.", "I turn ideas into design, and design into experience.")}</p>
        <p className="mt-2 text-white/60">{site.role}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/works" className="pill bg-accent text-white">{t("İşlerim", "My work")}</Link>
          <Link to="/contact" className="pill border border-[#2997ff] text-[#2997ff]">{t("İletişim", "Contact")}</Link>
        </div>
      </section>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {cats.map(([Icon, key, title, sub], i) => {
          const mine = works.filter((p) => p.category === key);
          const cover = mine.find((p) => p.cover)?.cover;
          const dark = i % 4 === 1 || i % 4 === 2;
          return (
            <Link key={key} to={`/works?cat=${key}`} className={`group tile ${dark ? "bg-black text-white" : "bg-soft"}`}>
              <h2 className="title">{title}</h2>
              <p className="mt-2 text-xl">{sub}</p>
              <span className={mine.length ? `pill mt-5 ${dark ? "border border-[#2997ff] text-[#2997ff]" : "bg-accent text-white"}` : "mt-5 text-muted"}>
                {mine.length ? t("İncele", "View") : t("Yakında", "Coming soon")}
              </span>
              {cover ? (
                <img src={cover} alt={title} loading="lazy" className="mt-8 min-h-0 w-full flex-1 object-contain" />
              ) : (
                <Icon size={110} strokeWidth={0.75} aria-hidden className="mt-10 opacity-80 transition duration-700 group-hover:scale-105" />
              )}
            </Link>
          );
        })}
      </div>

      <section className="mt-3 rounded-none bg-soft px-6 py-20 text-center">
        <h2 className="title">{t("Kullandığım programlar", "Software I use")}</h2>
        <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-5 md:grid-cols-4">
          {software.map(([Icon, label]) => (
            <li key={label} className="box"><Icon size={36} strokeWidth={1.5} aria-hidden />{label}</li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-5xl px-2 py-20 text-center">
        <h2 className="title">{t("Benimle iletişime geçin", "Get in touch")}</h2>
        <p className="lead mx-auto mt-4 text-muted">{about.intro}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {contacts.map(([Icon, label, url, color]) => (
            <a key={label} href={url} target={url.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="box text-accent">
              <Icon size={44} strokeWidth={1.5} className={color} aria-hidden />{label}
            </a>
          ))}
        </div>
        <Link to="/about" className="mt-10 inline-block text-accent hover:underline">{t("Hakkımda daha fazlası", "More about me")}</Link>
      </section>
    </div>
  );
}

export function Works() {
  const cat = useSearchParams()[0].get("cat");
  const items = cat ? works.filter((p) => p.category === cat) : works;
  return (
    <Page title={t("İşler", "Works")} intro={items.length ? t("Çalışmalarım.", "My projects.") : t("Projeler yakında burada.", "Projects are coming soon.")}>
      <Grid items={items} />
    </Page>
  );
}

export const Lab = () => (
  <Page title="Concept Lab" intro="Personal concepts and experimental studies. None of these are client work."><Grid items={lab} lab /></Page>
);

export function Detail() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  return (
    <Page title={p.title} intro={p.summary}>
      <Media src={p.cover} label={p.title} ratio="aspect-video" />
      <div className="my-16 grid gap-10 md:grid-cols-3">
        <p className="lead md:col-span-2">{p.details}</p>
        <dl className="space-y-4">
          {[["Project type", p.type], ["Category", p.category], ["Year", p.year], ["Tools", p.tools.join(", ")]].map(([k, v]) => (
            <div key={k}><dt className="text-muted">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
      <Gallery images={p.gallery} title={p.title} />
      <Link to={p.section === "lab" ? "/lab" : "/works"} className="mt-16 inline-block text-accent">Back to {p.section === "lab" ? "Concept Lab" : "Works"}</Link>
    </Page>
  );
}

const Rows = ({ rows }: { rows: string[][] }) => (
  <div>{rows.map(([k, v]) => (
    <div key={k} className="grid gap-3 border-t border-line py-10 md:grid-cols-3">
      <h2 className="text-xl font-semibold">{k}</h2><p className="lead md:col-span-2">{v}</p>
    </div>
  ))}</div>
);

export const About = () => <Page title={t("Hakkımda", "About")} intro={about.intro}><Rows rows={about.sections} /></Page>;

export const Experience = () => (
  <Page title={t("Eğitim", "Education")} intro={t("Okuduğum okullar.", "Where I have studied.")}>
    <ol className="border-l border-line">{timeline.map((t) => (
      <li key={t.group} className="relative pb-14 pl-8">
        <span className="absolute -left-[5px] top-2.5 size-2.5 rounded-full bg-ink" />
        <h2 className="text-2xl font-semibold">{t.group}</h2><p className="mt-2 text-muted">{t.text}</p>
      </li>
    ))}</ol>
  </Page>
);

export const Beyond = () => (
  <Page title="Beyond Design" intro="A visual journal of photographs, references and things in progress.">
    <div className="gap-6 md:columns-3">{journal.map((j, i) => (
      <figure key={j.title} className="group mb-10 break-inside-avoid">
        <Media src={j.image} label={j.title} ratio={["aspect-[4/5]", "aspect-square", "aspect-[4/3]"][i % 3]} />
        <figcaption className="mt-3 text-muted">{j.note}</figcaption>
      </figure>
    ))}</div>
  </Page>
);

export const Contact = () => <Page title={t("İletişim", "Contact")} intro={t("Proje, iş birliği veya staj için yazın.", "Say hello about a project, a collaboration or an internship.")}><Links /></Page>;

export const NotFound = () => (
  <Page title="Page not found" intro="This address doesn’t match any page."><Link to="/" className="text-accent">Go to the home page</Link></Page>
);
