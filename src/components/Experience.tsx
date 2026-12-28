import { roles } from "@/data/experience";
import { Panel } from "./Panel";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <Panel
      id="experience"
      title="Experience"
      lead="Product engineering at ImpleVista BD, including client projects I delivered as part of my ImpleVista role for two Australian customers."
    >
      <ol className="x-roles">
        {roles.map((role, i) => (
          <Reveal as="li" key={`${role.company}-${role.period}`} delay={i * 60} className="x-roleitem">
            <div className="x-role-head">
              <h3>{role.title}</h3>
              <span>{role.period}</span>
            </div>
            <p className="x-role-co">{role.company}</p>
            <p className="x-role-detail">{role.detail}</p>
            <ul className="x-bullets">
              {role.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <ul className="x-chips" aria-label="Technologies">
              {role.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Panel>
  );
}
