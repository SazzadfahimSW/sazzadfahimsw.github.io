import { skillGroups } from "@/data/skills";
import { Panel } from "./Panel";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <Panel id="skills" title="Skills">
      <div className="x-tiles">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 60} className="x-tile">
            <h3>{g.title}</h3>
            <ul className="x-chips">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Panel>
  );
}
