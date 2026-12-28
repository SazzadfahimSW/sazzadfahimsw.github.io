import { certifications, education, publication } from "@/data/credentials";
import { ArrowUpRightIcon } from "./Icons";
import { Panel } from "./Panel";
import { Reveal } from "./Reveal";

export function Credentials() {
  return (
    <Panel id="credentials" title="Credentials">
      <div className="x-tiles">
        <Reveal className="x-tile">
          <p className="x-where">Certifications</p>
          {certifications.map((c) => (
            <div key={c.name} className="x-tile-item">
              <h3>{c.name}</h3>
              <p>{c.detail}</p>
            </div>
          ))}
        </Reveal>
        <Reveal delay={60} className="x-tile">
          <p className="x-where">Education</p>
          <div className="x-tile-item">
            <h3>{education.degree}</h3>
            <p>
              {education.school} · {education.detail}
            </p>
            <p>{education.extra}</p>
          </div>
        </Reveal>
        <Reveal delay={120} className="x-tile">
          <p className="x-where">Publication</p>
          <div className="x-tile-item">
            <h3>{publication.title}</h3>
            <p>{publication.venue}</p>
            <a className="x-soft x-inline" href={publication.href} target="_blank" rel="noopener noreferrer">
              Read the paper
              <ArrowUpRightIcon />
            </a>
          </div>
        </Reveal>
      </div>
    </Panel>
  );
}
