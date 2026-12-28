import { facts, profile } from "@/data/profile";
import { CountUp } from "./CountUp";
import { ArrowRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="about" aria-labelledby="about-title" className="x-band x-intro">
      <div className="x-panel x-intro-panel">
        <picture className="x-photo">
          <source srcSet="/headshot.webp?v=4" type="image/webp" />
          <img
            src="/headshot.jpg?v=4"
            alt={`Photo of ${profile.name}`}
            width={380}
            height={380}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <h1 id="about-title" className="x-name">
          {profile.name}
        </h1>
        <p className="x-role">
          {profile.title} · {profile.location}
        </p>
        <p className="x-lead">
          {profile.roleLead} {profile.roleFocus}. {profile.intro} Take a look at my{" "}
          <a className="x-soft" href="#projects">
            recent projects
          </a>
          .
        </p>
        <p className="x-muted">
          {profile.status}. {profile.remote}.
        </p>
        <a className="x-btn" href={profile.resumeHref} target="_blank" rel="noopener noreferrer">
          View Resume
          <ArrowRightIcon />
        </a>
        <dl className="x-stats">
          {facts.map((fact, i) => (
            <Reveal key={fact.label} delay={i * 70} className="x-stat">
              <dt className="sr-only">{fact.label}</dt>
              <dd>
                <CountUp value={fact.value} className="x-stat-v" />
                <span className="x-stat-l">{fact.label}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
