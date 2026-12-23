import { useEffect, useState } from "react";
import { Skills, Education, Projects, Experience, Certificates, Contact } from "./pages";

const pages = { skills: Skills, education: Education, projects: Projects, experience: Experience, certificates: Certificates, contact: Contact };
const stars = Array.from({ length: 90 }, (_, i) => ({
  left: `${(i * 61.8) % 100}%`, top: `${(i * 37.7) % 100}%`,
  animationDelay: `${(i % 9) * 0.7}s`, width: 1 + (i % 3), height: 1 + (i % 3),
}));
const read = () => window.location.hash.replace(/^#\/?/, "");

function Home() {
  return (
    <div className="hero">
      <div>
        <h1>Sahasra Oliyarasi MJ</h1>
        <p>Full-stack developer and final-year CSE student. I build web apps that help people keep habits, practise English and spot fake internships.</p>
        <a className="btn gold" href="#/projects">View projects</a>
        <a className="btn" href="/Resume.pdf" download>Download resume</a>
      </div>
      <div className="moon" role="img" aria-label="Moon"><span /></div>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState(read);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const change = () => { setRoute(read()); setMenu(false); window.scrollTo({ top: 0, behavior: "instant" }); };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const Page = pages[route] || Home;

  return (
    <>
      <div className="sky" aria-hidden="true">{stars.map((s, i) => <i key={i} style={s} />)}</div>
      <header>
        <a className="logo" href="#/">Sahasra</a>
        <button className="menu" aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(!menu)}>{menu ? "Close" : "Menu"}</button>
        <nav id="nav" className={menu ? "open" : ""}>{Object.keys(pages).map((n) => (
          <a key={n} onClick={() => setMenu(false)} href={`#/${n}`} aria-current={route === n ? "page" : undefined}>{n[0].toUpperCase() + n.slice(1)}</a>
        ))}</nav>
      </header>
      {pages[route] && <div className="comet" key={"c" + route} aria-hidden="true" />}
      <main key={route} className={pages[route] ? "page" : ""}><Page /></main>
    </>
  );
}
