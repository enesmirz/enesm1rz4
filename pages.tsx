import { Box, Camera, Clapperboard, GalleryVertical, Globe, Megaphone, Shapes, Sparkles } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Gallery, Grid, Links, Media } from "./components";
import { about, aiTools, focus, journal, logos, site, timeline, tools } from "./site";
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
const contacts = [
  [logos.gmail, site.email, `mailto:${site.email}`],
  [logos.instagram, site.socials[0].handle, site.socials[0].url],
  [logos.linkedin, site.socials[1].handle, site.socials[1].url],
] as const;

export function Home() {
  useMeta("Portfolio", site.role);
  return (
    <div className="p-3">
      <section className="tile bg-black text-white" style={{ minHeight: "36rem" }}>
        <p className="mb-4 text-xl text-white/70">{site.greeting}</p>
        <h1 className="display">{site.name}</h1>
        <p className="mt-5 text-2xl">{site.tagline}</p>
        <p className="mt-2 text-white/60">{site.role} · {site.location}</p>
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

      <Link to="/lab" className="group tile mt-3 bg-[#ECEAF4]" style={{ minHeight: "20rem" }}>
        <p className="text-sm font-medium text-muted">{t("Deneysel arşiv", "Experimental archive")}</p>
        <h2 className="title mt-3">Concept Lab</h2>
        <p className="mt-2 max-w-xl text-xl">{t("Kişisel ve deneysel marka kimlikleri, afiş serileri ve reklam kampanyası fikirlerinin toplandığı yaratıcı laboratuvar.", "A creative lab for personal and experimental brand identities, poster series and ad campaign ideas.")}</p>
        <span className="pill mt-6 bg-accent text-white">{t("Konseptleri incele", "Explore the concepts")}</span>
      </Link>

      <section className="mt-3 rounded-none bg-soft px-6 py-20 text-center">
        <h2 className="title">{t("Kullandığım programlar", "Software I use")}</h2>
        <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-5 md:grid-cols-4">
          {tools.map(({ label, logo }) => (
            <li key={label} className="box"><img src={logo} alt="" className="size-14 object-contain" />{label}</li>
          ))}
        </ul>
        <p className="mt-12 text-sm font-medium uppercase tracking-wider text-muted">{t("Yapay zeka destekli süreç", "AI-assisted workflow")}</p>
        <ul className="mt-5 flex flex-wrap justify-center gap-3">
          {aiTools.map(({ label, logo }) => (
            <li key={label} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm shadow-[2px_3px_8px_rgb(0_0_0/.06)]"><img src={logo} alt="" className="size-5 object-contain" />{label}</li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-5xl px-2 py-20 text-center">
        <h2 className="title">{t("Benimle iletişime geçin", "Get in touch")}</h2>
        <p className="lead mx-auto mt-4 text-muted">{about.intro}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {contacts.map(([logo, label, url]) => (
            <a key={url} href={url} target={url.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="box text-accent">
              <img src={logo} alt="" className="size-12 object-contain" />{label}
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
  <Page title="Concept Lab" intro={t("Kişisel konseptler ve deneysel çalışmalar. Hiçbiri müşteri işi değildir.", "Personal concepts and experimental studies. None of these are client work.")}><Grid items={lab} lab /></Page>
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
          {[[t("Proje türü", "Project type"), p.type], [t("Kategori", "Category"), p.category], [t("Yıl", "Year"), p.year], [t("Araçlar", "Tools"), p.tools.join(", ")]].map(([k, v]) => (
            <div key={k}><dt className="text-muted">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
      <Gallery images={p.gallery} title={p.title} />
      <Link to={p.section === "lab" ? "/lab" : "/works"} className="mt-16 inline-block text-accent">{t("Geri dön:", "Back to")} {p.section === "lab" ? "Concept Lab" : t("İşler", "Works")}</Link>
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

export const About = () => (
  <Page title={t("Hakkımda", "About")} intro={about.intro}>
    <Rows rows={about.sections} />
    <h2 className="title mb-8 mt-24">{t("Neler üretiyorum?", "What I make")}</h2>
    <ul className="grid gap-3 md:grid-cols-2">
      {focus.map(([k, v]) => (
        <li key={k} className="rounded-[18px] bg-soft p-6"><h3 className="text-lg font-semibold">{k}</h3><p className="mt-1 text-muted">{v}</p></li>
      ))}
    </ul>
  </Page>
);

export const Experience = () => (
  <Page title={t("Eğitim", "Education")} intro={t("Okuduğum okullar.", "Where I have studied.")}>
    <ol className="border-l border-line">{timeline.map((e) => (
      <li key={e.group} className="relative pb-14 pl-8">
        <span className="absolute -left-[5px] top-2.5 size-2.5 rounded-full bg-ink" />
        <div className="flex items-center gap-6">
          <img src={e.logo} alt="" className="h-20 w-24 shrink-0 object-contain" />
          <div><p className="text-sm text-muted">{e.years}</p><h2 className="text-2xl font-semibold">{e.group}</h2><p className="mt-1 text-muted">{e.text}</p></div>
        </div>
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
