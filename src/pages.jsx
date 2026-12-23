import { useEffect, useRef, useState } from "react";
import * as d from "./data";

const delay = (i, step = 0.1) => ({ animationDelay: `${i * step}s` });
const Out = ({ href, children, ...rest }) =>
  href ? <a href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a> : null;
const Tabs = ({ items, value, onChange }) => (
  <div className="tabs">{items.map((t) => (
    <button key={t} aria-pressed={t === value} onClick={() => onChange(t)}>{t}</button>
  ))}</div>
);

export function Skills() {
  const groups = Object.entries(d.skills);
  const [pick, setPick] = useState(null);
  return (
    <>
      <h2>Skills</h2>
      <Tabs items={groups.map(([g]) => g)} value={pick} onChange={(g) => setPick(g === pick ? null : g)} />
      <div className="orbits">
        <div className="sun">SM</div>
        {groups.map(([g, list], r) => (
          <div key={g} className={`ring${pick && pick !== g ? " dim" : ""}`} style={{ "--r": r }}>
            {list.map((s, i) => (
              <span key={s} style={{ "--a": `${(360 / list.length) * i + r * 37}deg`, "--t": `${30 + r * 14}s` }}>{s}</span>
            ))}
          </div>
        ))}
      </div>
      <div className="constellations">{groups.filter(([g]) => !pick || g === pick).map(([g, list]) => (
        <section key={g}>
          <h3>{g}</h3>
          <div>
            <svg viewBox={`0 0 100 ${list.length * 56}`} preserveAspectRatio="none" aria-hidden="true">
              <polyline points={list.map((s, i) => `${i % 2 ? 45 : 10},${i * 56 + 28}`).join(" ")} />
            </svg>
            <ul>{list.map((s, i) => <li key={s} style={{ left: `${i % 2 ? 45 : 10}%`, ...delay(i, 0.18) }}>{s}</li>)}</ul>
          </div>
        </section>
      ))}</div>
      <div className="skill-list">{groups.filter(([g]) => !pick || g === pick).map(([g, list]) => (
        <p key={g}><b>{g}</b> {list.join(", ")}</p>
      ))}</div>
    </>
  );
}

export function Education() {
  const steps = [...d.education].reverse();
  return (
    <>
      <h2>Education</h2>
      <ol className="climb">{steps.map(([t, where, note], i) => (
        <li key={t} style={{ "--i": i }}>
          <i />
          <h3>{t}</h3><p>{where}</p><strong>{note}</strong>
        </li>
      ))}</ol>
    </>
  );
}

const planets = ["Mercury", "Venus", "Earth", "Mars", "Jupiter"];

export function Projects() {
  const kinds = { Featured: d.featured, "More builds": d.otherProjects, Designs: d.figmaProjects };
  const [kind, setKind] = useState("Featured");
  const [n, setN] = useState(0);
  const list = kinds[kind];
  const p = d.featured[n];
  const move = (by) => setN((n + by + d.featured.length) % d.featured.length);
  return (
    <>
      <h2>Projects</h2>
      <Tabs items={Object.keys(kinds)} value={kind} onChange={setKind} />
      {kind === "Featured" ? (
        <div className="stage">
          <figure key={"planet" + n} className={`planet ${planets[n % planets.length].toLowerCase()}`}>
            <div aria-hidden="true"><b /><em /></div>
            <figcaption>{planets[n % planets.length]}</figcaption>
          </figure>
          <article key={p.title} className="slide" aria-live="polite">
            <h3>{p.title}</h3><p>{p.text}</p><small>{p.tech}</small>
            <div className="links"><Out href={p.live}>Live site</Out><Out href={p.code}>Code</Out></div>
          </article>
          <div className="picker">
            <button onClick={() => move(-1)} aria-label="Previous project">‹</button>
            {d.featured.map((x, i) => <button key={x.title} aria-pressed={i === n} aria-label={x.title} onClick={() => setN(i)}>{x.title}</button>)}
            <button onClick={() => move(1)} aria-label="Next project">›</button>
          </div>
        </div>
      ) : (
        <div className="grid" key={kind}>{list.map((x, i) => (
          <Out key={x.title} href={x.link} className="tile" style={delay(i, 0.07)}>
            <h3>{x.title}</h3><p>{x.description}</p><small>{x.tech.join(", ")}</small>
          </Out>
        ))}</div>
      )}
    </>
  );
}

function Viewer({ item, onClose }) {
  const box = useRef(null);
  useEffect(() => { if (item) box.current.showModal(); }, [item]);
  return (
    <dialog ref={box} onClose={onClose} onClick={(e) => e.target === box.current && box.current.close()}>
      {item && (
        <div>
          <div className="frame"><img src={item.img} alt={item.title} /></div>
          <h3>{item.title}</h3><p>{item.issuer}</p>
          <div className="actions">
            <Out href={item.img}>Open full image</Out>
            <button onClick={() => box.current.close()}>Close</button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function Experience() {
  const [shown, setShown] = useState(null);
  const [tab, setTab] = useState("Internships");
  const [n, setN] = useState(0);
  const v = d.interviewData[n];
  return (
    <>
      <h2>Experience</h2>
      <Tabs items={["Internships", "Interviews"]} value={tab} onChange={setTab} />
      {tab === "Internships" ? (
        <div className="flips">{d.experienceData.map((x, i) => (
          <article key={x.company} style={delay(i, 0.2)}>
            <button className="preview" onClick={() => setShown({ title: x.company, issuer: x.role, img: x.img })} aria-label={`Enlarge ${x.company} certificate`}>
              <span className="frame"><img src={x.img} alt="" loading="lazy" /></span>
            </button>
            <h3>{x.company}</h3><p>{x.role}</p><small>{x.duration}</small>
            <Out href={x.img}>View certificate</Out>
          </article>
        ))}</div>
      ) : (
        <div className="interviews">
          <div className="companies">{d.interviewData.map((c, i) => (
            <button key={c.company} aria-pressed={i === n} onClick={() => setN(i)}>{c.company}</button>
          ))}</div>
          <div key={v.company}>
            <h3>{v.role}</h3><p className="outcome">{v.outcome}</p>
            <ol className="flight">{v.rounds.map((r, i) => (
              <li key={r.title} style={delay(i, 0.3)}><h4>{r.title}</h4><p>{r.description}</p></li>
            ))}</ol>
          </div>
        </div>
      )}
      <Viewer item={shown} onClose={() => setShown(null)} />
    </>
  );
}

const award = { title: "Top SkillRack Coder, II year", issuer: "Department of CSE, Francis Xavier Engineering College", img: "/achievements/skillrack.jpeg" };

const Face = ({ c }) =>
  c.img ? <img src={c.img} alt={c.title} /> : (
    <span className="face"><em>{c.issuer}</em><b>{c.title}</b><i aria-hidden="true">★</i></span>
  );

export function Certificates() {
  const [open, setOpen] = useState(null);
  const [tab, setTab] = useState("Certificates");
  const badges = tab === "Badges";
  const show = setOpen;
  return (
    <>
      <h2>Certificates</h2>
      <Tabs items={["Certificates", "Journals", "Badges", "Achievements"]} value={tab} onChange={setTab} />
      {tab === "Achievements" ? (
        <figure className="trophy">
          <button className="led" onClick={() => show(award)} aria-label="Enlarge SkillRack achievement">
            <img src={award.img} alt="Sahasra named a top SkillRack coder of second year CSE, with 302 problems solved" />
          </button>
          <div className="beam" aria-hidden="true" />
          <figcaption><h3>{award.title}</h3><p>{award.issuer}. 302 problems solved. My first recognition.</p></figcaption>
        </figure>
      ) : (
        <div className={`gallery${badges ? " badges" : ""}`} key={tab}>{({ Certificates: d.certificates, Journals: d.journals, Badges: d.badges })[tab].map((c, i) => (
          <button key={c.title} style={delay(i, 0.08)} onClick={() => show(c)}>
            <div className="frame"><Face c={c} /></div>
            <strong>{c.title}</strong><small>{c.issuer}</small>
          </button>
        ))}</div>
      )}
      <Viewer item={open} onClose={() => setOpen(null)} />
    </>
  );
}

export function Contact() {
  const [state, setState] = useState("idle");
  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  };
  return (
    <div className="contact">
      <div>
        <h2>Contact</h2>
        <div className={`radar ${state}`} aria-hidden="true"><i /><i /><i /><b /></div>
        <div className="links">
          <Out href="https://github.com/Sahasra-MJ">GitHub</Out>
          <Out href="https://www.linkedin.com/in/sahasra-oliyarasi-m-j18/">LinkedIn</Out>
          <a href="mailto:sahasramayildevv@gmail.com">Email</a>
        </div>
      </div>
      <form action="https://formspree.io/f/mpwvkdly" method="POST" onSubmit={send}>
        <label>Name<input name="name" required /></label>
        <label>Email<input type="email" name="email" required /></label>
        <label>Message<textarea name="message" rows="5" required /></label>
        <button className="btn gold" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
        <p role="status">{state === "sent" ? "Message sent." : state === "failed" ? "Message not sent. Try again, or use the email link." : ""}</p>
      </form>
    </div>
  );
}
