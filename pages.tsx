import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { Gallery, Grid, Links, Media, Shelf } from "./components";
import { about, journal, site, timeline } from "./site";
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

function Heading({ title, note }: { title: string; note: string }) {
  return <h2 className="wrap title">{title}. <span className="text-muted">{note}</span></h2>;
}

export function Home() {
  useMeta("Portfolio", site.role);
  return (
    <>
      <section className="px-6 pb-16 pt-24 text-center md:pt-32">
        <h1 lang="tr" className="display">Merhaba, ben Enes.</h1>
        <p lang="tr" className="lead mx-auto mt-6">Fikirleri tasarıma, tasarımı deneyime dönüştürüyorum.</p>
        <p className="mt-3 text-muted">{site.role}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/works" className="pill bg-accent text-white">View works</Link>
          <Link to="/contact" className="pill border border-accent text-accent">Contact me</Link>
        </div>
      </section>
      <div className="bg-soft py-20">
        <Heading title="Selected works" note="Sample projects, for now." />
        <Shelf items={works} />
      </div>
      <div className="py-20">
        <Heading title="Concept Lab" note="Ideas without a client." />
        <div className="mt-10 grid gap-3 px-3 md:grid-cols-2">
          {lab.map((p, i) => (
            <Link key={p.slug} to={`/project/${p.slug}`} className={`tile ${i % 3 === 0 ? "bg-black text-white" : "bg-soft"}`}>
              <h3 className="title">{p.title}</h3>
              <p className="mt-2 text-lg">{p.summary}</p>
              <span className="pill mt-5 bg-accent text-white">Learn more</span>
              {p.cover && <img src={p.cover} alt="" loading="lazy" className="mt-8 min-h-0 w-full flex-1 object-contain" />}
            </Link>
          ))}
        </div>
      </div>
      <section className="bg-soft py-24 text-center">
        <p className="title mx-auto max-w-3xl px-6">{about.intro}</p>
        <Link to="/about" className="mt-8 inline-block text-accent hover:underline">More about me</Link>
      </section>
      <section className="wrap py-20"><Links /></section>
    </>
  );
}

export function Works() {
  const filters = ["All", ...new Set(["Graphic Design", "Branding", "Web Design", "Digital Campaign", "Motion Design", "Photography", ...works.map((p) => p.category)])];
  const [active, setActive] = useState("All");
  return (
    <Page title="Works" intro="A growing archive. Projects marked Sample are fictional placeholders.">
      <div className="mb-12 flex flex-wrap gap-x-6 gap-y-3 border-b border-line pb-4">
        {filters.map((f) => (
          <button key={f} onClick={() => setActive(f)} aria-pressed={active === f} className={active === f ? "text-ink font-semibold" : "text-muted hover:text-accent"}>{f}</button>
        ))}
      </div>
      <Grid items={works.filter((p) => active === "All" || p.category === active)} />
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

export const About = () => <Page title="About" intro={about.intro}><Rows rows={about.sections} /></Page>;

export const Experience = () => (
  <Page title="Experience" intro="Education, projects and the milestones ahead.">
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

export const Contact = () => <Page title="Contact" intro="Say hello about a project, a collaboration or an internship."><Links /></Page>;

export const NotFound = () => (
  <Page title="Page not found" intro="This address doesn’t match any page."><Link to="/" className="text-accent">Go to the home page</Link></Page>
);
