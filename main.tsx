import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components";
import { About, Beyond, Contact, Detail, Experience, Home, Lab, NotFound, Works } from "./pages";
import { site } from "./site";
import "./index.css";

function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return (
    <>
      <Header />
      <main key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<Works />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/project/:slug" element={<Detail />} />
          <Route path="/about" element={<About />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/beyond" element={<Beyond />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="wrap flex flex-wrap justify-between gap-2 border-t border-line py-8 text-sm text-muted">
        <span>© {new Date().getFullYear()} {site.name}</span><span>{site.motto} · {site.location}</span>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<HashRouter><App /></HashRouter>);
