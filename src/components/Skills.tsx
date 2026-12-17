import { skillGroups } from "@/data/skills";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function Skills() {
  return (
    <Section id="skills" kicker="Skills" title="What I work with" alt>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 70} className="card p-6">
            <h3 className="text-[15px] font-semibold">{group.title}</h3>
            <div className="mt-4">
              <Tags items={group.items} label={group.title} />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
