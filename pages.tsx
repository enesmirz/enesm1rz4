import { Box, Camera, Clapperboard, GalleryVertical, Globe, Image as ImageIcon, Instagram, Linkedin, Mail, Megaphone, Palette, PenTool, Shapes, Sparkles } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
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

const skills = [
  [Shapes, "Logo"],
  [GalleryVertical, t("Afiş", "Poster")],
  [Camera, t("Fotoğraf", "Photo")],
  [Clapperboard, "Video"],
  [Box, t("3B Çizim", "3D")],
  [Globe, "Web"],
  [Sparkles, t("Yapay Zeka", "AI")],
  [Megaphone, t("Reklam", "Ads")],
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
    <div className="mx-auto max-w-5xl px-5 pb-20 text-center">
      <div aria-hidden className="mx-auto mt-14 flex size-24 items-center justify-center rounded-full bg-accent text-3xl font-semibold text-white">EM</div>
      <h1 className="title mt-8">{site.name}</h1>
      <p className="mt-3 text-xl">{t("Fikirleri tasarıma, tasarımı deneyime dönüştürüyorum.", "I turn ideas into design, and design into experience.")}</p>
      <p className="mt-2 text-muted">{site.role}</p>

      <ul className="mt-12 grid grid-cols-4 gap-y-8 md:grid-cols-8">
        {skills.map(([Icon, label]) => (
          <li key={label}>
            <Link to="/works" className="flex flex-col items-center gap-3 text-sm hover:text-accent"><Icon size={40} strokeWidth={1.5} aria-hidden />{label}</Link>
          </li>
        ))}
      </ul>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {contacts.map(([Icon, label, url, color]) => (
          <a key={label} href={url} target={url.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="box text-accent">
            <Icon size={44} strokeWidth={1.5} className={color} aria-hidden />{label}
          </a>
        ))}
      </div>

      {projects.map((p) => (
        <section key={p.slug} className="mt-5 overflow-hidden rounded-[18px] bg-soft px-6 pt-14">
          <h2 className="title">{p.title}</h2>
          <p className="mt-3 text-xl">{p.summary}</p>
          <Link to={`/project/${p.slug}`} className="pill mt-5 bg-accent text-white">{t("İncele", "Learn more")}</Link>
          {p.cover && <img src={p.cover} alt={p.title} loading="lazy" className="mx-auto mt-10 max-h-[36rem] w-full object-contain" />}
          <div className="h-10" />
        </section>
      ))}

      <h2 className="mt-20 text-2xl font-semibold">{t("Kullandığım programlar", "Software I use")}</h2>
      <ul className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
        {software.map(([Icon, label]) => (
          <li key={label} className="box"><Icon size={36} strokeWidth={1.5} aria-hidden />{label}</li>
        ))}
      </ul>

      <p className="mt-16 text-muted">{about.intro} <Link to="/about" className="text-accent hover:underline">{t("Hakkımda daha fazlası", "More about me")}</Link></p>
    </div>
  );
}

export function Works() {
  return (
    <Page title={t("İşler", "Works")} intro={works.length ? t("Çalışmalarım.", "My projects.") : t("Projeler yakında burada.", "Projects are coming soon.")}>
      <Grid items={works} />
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
