import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PublicNav } from '../components/PublicNav';
import { Brand } from '../components/Brand';
import { founder } from '../founder';

function Timeline({ title, entries }: { title: string; entries: string[][] }) {
  return <section className="about-block"><h2>{title}</h2><ol className="about-list">{entries.map(([date, name, org]) =>
    <li key={name}><small>{date}</small><h3>{name}</h3><p>{org}</p></li>
  )}</ol></section>;
}

export function About() {
  useEffect(() => {
    const oldTitle = document.title;
    document.title = 'About VertexPath · Kaustubh Jadhav';
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => { document.title = oldTitle; };
  }, []);
  return <div className="about-page"><PublicNav />
    <main>
      <section className="about-lead"><div>
        <p className="eyebrow-text">About VertexPath</p>
        <h1>From learning<br/>to <em>doing.</em></h1>
        <p>Career preparation rarely happens in order. A job description leads to a missing skill. An interview exposes a project you need to explain better. VertexPath brings those moments into one workspace, so developers can carry what they learn into their next application.</p>
        <Link className="about-link" to="/#journey">Explore the career journey <ArrowUpRight size={16}/></Link>
      </div><figure><img src={founder.portrait} alt="Kaustubh Jadhav" width="640" height="640" fetchPriority="high"/>
        <figcaption><strong>{founder.name}</strong><span>{founder.role}</span></figcaption>
      </figure></section>
      <section className="about-block"><h2>Meet the founder</h2><div><h3>{founder.name}</h3><p>{founder.introduction}</p>
        <blockquote>“{founder.approach}”<cite><a href={founder.portfolio}>Kaustubh, on his approach to building software</a></cite></blockquote>
        <a className="about-link" href={founder.resume}>Read his résumé <ArrowUpRight size={16}/></a>
      </div></section>
      <Timeline title="Education" entries={founder.education}/>
      <section className="about-block"><h2>Technical expertise</h2><dl>{founder.skills.map(([title, body])=><div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl></section>
      <section className="about-block"><h2>Selected projects</h2><div className="about-list">{founder.projects.map(p=><article key={p.name}><small>{p.stack}</small><h3>{p.name}</h3><p>{p.description}</p><div className="about-links"><a href={p.repo}>Source code ↗</a>{p.demo && <a href={p.demo}>Visit project ↗</a>}</div></article>)}</div></section>
      <Timeline title="Experience & training" entries={founder.experience}/>
      <section className="about-block"><h2>Selected credentials</h2><ul className="about-list">{founder.credentials.map(c=><li key={c.title}><small>{c.date} · {c.issuer}</small><h3><a href={c.url}>{c.title} ↗</a></h3></li>)}</ul></section>
      <section className="about-block"><h2>A note from the founder</h2><p>{founder.message}</p></section>
      <section className="about-block"><h2>Connect with Kaustubh</h2><div className="about-links">{founder.links.map(([label,url])=><a href={url} key={label}>{label} ↗</a>)}</div></section>
    </main><footer><Link to="/"><Brand showText size={26}/></Link><Link to="/#contact">Contact VertexPath</Link></footer>
  </div>;
}
