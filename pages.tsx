import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { Gallery, Grid, Links, Media } from "./components";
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

function Section({ title, to, children }: { title: string; to: string; children: ReactNode }) {
  return (
    <section className="wrap py-20 md:py-32">
      <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="title">{title}</h2>
        <Link to={to} className="text-accent hover:underline">View {title}</Link>
      </div>
      {children}
    </section>
  );
}

export function Home() {
  useMeta("Portfolio", site.role);
  return (
    <>
      <section className="wrap flex min-h-[80svh] flex-col justify-center py-20">
        <h1 lang="tr" className="display">Merhaba,<br />ben Enes.</h1>
        <p lang="tr" className="lead mt-10">Fikirleri tasarıma, tasarımı deneyime dönüştürüyorum.</p>
        <p className="mt-3 text-muted">{site.role}</p>
      </section>
      <Section title="Selected Works" to="/works"><Grid items={works.slice(0, 4)} /></Section>
      <div className="bg-soft"><Section title="Concept Lab" to="/lab"><Grid items={lab.slice(0, 2)} lab /></Section></div>
      <Section title="About Me" to="/about"><p className="title max-w-4xl">{about.intro}</p></Section>
      <Section title="Contact" to="/contact"><Links /></Section>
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
