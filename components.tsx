import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "./site";
import { lang, switchLang, t } from "./lang";
import type { Project } from "./projects";

const nav = [[t("Portfolyom", "Portfolio"), "/works"], [t("Deneme Atölyesi", "Experiment Studio"), "/lab"], [t("Hakkımda", "About"), "/about"], [t("Eğitim", "Education"), "/experience"], [t("İletişim", "Contact"), "/contact"]];

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="sticky top-0 z-10 border-b border-line/60 bg-[#fbfbfd]/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="wrap flex h-12 items-center justify-between">
        <Link to="/" className="font-semibold tracking-tight">{site.name}</Link>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        <nav className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-12 flex-col gap-5 border-b border-line bg-white p-6 text-base md:gap-8 md:text-xs md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0`}>
          {nav.map(([label, to]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `transition-colors hover:text-accent ${isActive ? "text-ink" : "text-muted"}`}>{label}</NavLink>
          ))}
          <button onClick={switchLang} className="text-left text-accent">{lang === "tr" ? "English" : "Türkçe"}</button>
        </nav>
      </div>
    </header>
  );
}

export function Media({ src, label, ratio = "aspect-[4/3]", dark = false }: { src?: string; label: string; ratio?: string; dark?: boolean }) {
  return (
    <div className={`${ratio} overflow-hidden ${dark ? "bg-lav text-ink" : "bg-soft text-ink"}`}>
      {src ? (
        <img src={src} alt={label} loading="lazy" decoding="async" className="size-full object-cover transition duration-700 group-hover:scale-[1.03]" />
      ) : (
        <div aria-hidden className="flex size-full items-end p-6 text-5xl font-semibold leading-none tracking-tighter transition duration-700 group-hover:scale-[1.03] md:text-7xl">{label}</div>
      )}
    </div>
  );
}

export function Grid({ items, lab = false }: { items: Project[]; lab?: boolean }) {
  return (
    <div className="grid gap-x-6 gap-y-14 md:grid-cols-12">
      {items.map((p, i) => {
        const wide = i % 4 === 0 || i % 4 === 3;
        return (
          <Link key={p.slug} to={`/project/${p.slug}`} className={`group ${lab ? (wide ? "md:col-span-7" : "md:col-span-5") : "md:col-span-6"}`}>
            <Media src={p.cover} label={p.title} dark={lab && i % 3 === 0} ratio={lab ? "aspect-[4/5]" : "aspect-[4/3]"} />
            <h3 className="mt-4 text-xl font-semibold group-hover:text-accent">{p.title}</h3>
            <p className="text-muted">{p.category}{p.year ? `, ${p.year}` : ""}. {p.type}</p>
            <p className="mt-1">{p.summary}</p>
          </Link>
        );
      })}
    </div>
  );
}

// Apple Store style row: swipe or scroll sideways
export function Shelf({ items }: { items: Project[] }) {
  return (
    <div className="shelf">
      {items.map((p, i) => (
        <Link key={p.slug} to={`/project/${p.slug}`} className={`group card ${["bg-beige","bg-lav","bg-sky"][i % 3]} text-ink`}>
          <div className="p-7">
            <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-2">{p.summary}</p>
            <p className="mt-2 text-sm text-muted">{p.category}{p.year ? `, ${p.year}` : ""}. {p.type}</p>
          </div>
          {p.cover && <img src={p.cover} alt={p.title} loading="lazy" className="min-h-0 flex-1 object-cover transition duration-700 group-hover:scale-[1.03]" />}
        </Link>
      ))}
    </div>
  );
}

export function Gallery({ images, title }: { images: string[]; title: string }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {images.map((src, i) => (
        <div key={i} className={i % 3 === 0 ? "md:col-span-2" : ""}>
          <Media src={src} label={`${title} ${i + 1}`} ratio={i % 3 === 0 ? "aspect-video" : "aspect-[4/5]"} />
        </div>
      ))}
    </div>
  );
}

export function Links() {
  const all = [{ label: "Email", url: site.email && `mailto:${site.email}` }, ...site.socials];
  return (
    <ul className="border-t border-line">
      {all.map((l) => (
        <li key={l.label} className="border-b border-line">
          {l.url ? (
            <a href={l.url} target={l.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex justify-between py-6 text-2xl hover:text-accent">{l.label}<ArrowUpRight /></a>
          ) : (
            <span className="flex justify-between py-6 text-2xl">{l.label}<span className="text-base text-muted">{t("Yakında", "Coming soon")}</span></span>
          )}
        </li>
      ))}
    </ul>
  );
}
