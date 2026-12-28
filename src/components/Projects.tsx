import type { ReactNode } from "react";
import { featuredProject, personalProjects, workProjects } from "@/data/projects";
import type { ProjectLink } from "@/data/types";
import {
  BookIcon,
  ChatArt,
  CoinArt,
  DocArt,
  GitHubIcon,
  GlobeIcon,
  PeopleArt,
  PlaneArt,
} from "./Icons";
import { Panel } from "./Panel";
import { ProjectCard, type CardLink } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { ShowAll } from "./ShowAll";

const linkIcon: Record<ProjectLink["icon"], ReactNode> = {
  live: <GlobeIcon />,
  code: <GitHubIcon />,
  docs: <BookIcon />,
};

const toLinks = (links: ProjectLink[]): CardLink[] =>
  links.map((l) => ({ label: l.label, href: l.href, icon: linkIcon[l.icon] }));

const workArt: Record<string, ReactNode> = {
  CUBIS: <CoinArt />,
  "IV Trip": <PlaneArt />,
  "Document Set provisioning plug-in": <DocArt />,
  IVHR: <PeopleArt />,
};

function MiniBenchmark() {
  const rows = featuredProject.benchmark.rows;
  const max = Math.max(...rows.map((r) => parseFloat(r.throughput)));
  return (
    <figure className="x-bench" aria-label="Concurrency benchmark, transfers per second">
      <figcaption>Concurrency benchmark · transfers per second</figcaption>
      {rows.map((r) => (
        <div key={r.strategy} className="x-bench-row">
          <span>{r.strategy}</span>
          <span className="x-bench-track">
            <i style={{ width: `${(parseFloat(r.throughput) / max) * 100}%` }} />
          </span>
          <em>
            {r.throughput} · {r.retries} retries
          </em>
        </div>
      ))}
    </figure>
  );
}

export function Projects() {
  const p = featuredProject;
  const b = p.benchmark;
  return (
    <>
      <Panel
        id="projects"
        title="Featured projects"
        lead="Personal builds, live and open source, where I go deeper on correctness and real-time systems."
      >
        <ShowAll>
          <Reveal className="x-cell">
            <ProjectCard label={p.status} name={p.name} art={<MiniBenchmark />} tags={p.tags.slice(0, 6)} links={toLinks(p.links)}>
              <p>{p.tagline}</p>
              {p.points.map((pt) => (
                <p key={pt.title}>
                  <strong>{pt.title}</strong> {pt.body}
                </p>
              ))}
              <p>
                <strong>{b.setup.replace(/^\/\/\s*/, "")}:</strong>{" "}
                {b.rows.map((r) => `${r.strategy} ${r.throughput} with ${r.retries} retries`).join(", ")}. All three
                runs passed: {b.checks.join(", ")}. {b.note}
              </p>
              <p>
                <strong>Invariants.</strong> {p.invariants.join(" ")} {p.invariantsNote}
              </p>
            </ProjectCard>
          </Reveal>
          {personalProjects.map((pp, i) => (
            <Reveal key={pp.name} delay={(i + 1) * 70} className="x-cell">
              <ProjectCard label={pp.status} name={pp.name} art={<ChatArt />} tags={pp.tags.slice(0, 6)} links={toLinks(pp.links)}>
                <p>{pp.tagline}</p>
                {pp.points.map((pt) => (
                  <p key={pt.title}>
                    <strong>{pt.title}</strong> {pt.body}
                  </p>
                ))}
              </ProjectCard>
            </Reveal>
          ))}
        </ShowAll>
      </Panel>
      <Panel id="shipped" title="Work I've shipped" lead="Products and client work I've built and shipped at ImpleVista BD.">
        <ShowAll>
          {workProjects.map((w, i) => (
            <Reveal key={w.name} delay={(i % 2) * 70} className="x-cell">
              <ProjectCard label={w.context} name={w.name} sub={w.summary} art={workArt[w.name] ?? <DocArt />} tags={w.tags}>
                <p>{w.body}</p>
              </ProjectCard>
            </Reveal>
          ))}
        </ShowAll>
      </Panel>
    </>
  );
}
