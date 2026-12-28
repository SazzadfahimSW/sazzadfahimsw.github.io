"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type CardLink = { label: string; href: string; icon: ReactNode };

type ProjectCardProps = {
  label: string;
  name: string;
  sub?: string;
  art: ReactNode;
  children: ReactNode;
  tags: string[];
  links?: CardLink[];
};

export function ProjectCard({ label, name, sub, art, children, tags, links = [] }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const check = () => {
      if (node.classList.contains("is-open")) return;
      setOverflows(node.scrollHeight > node.clientHeight + 2);
    };
    check();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(check);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="x-card">
      <div className="x-art">{art}</div>
      <p className="x-where">{label}</p>
      <h3 className="x-card-title">{name}</h3>
      {sub ? <p className="x-card-sub">{sub}</p> : null}
      <div ref={ref} className={`x-txt ${open ? "is-open" : ""}`}>
        {children}
      </div>
      {overflows || open ? (
        <button type="button" className="x-more-txt" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? "See less" : "See more"}
        </button>
      ) : null}
      <ul className="x-chips" aria-label="Technologies">
        {tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {links.length ? (
        <p className="x-links">
          {links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
              {l.icon}
              {l.label}
            </a>
          ))}
        </p>
      ) : null}
    </article>
  );
}
