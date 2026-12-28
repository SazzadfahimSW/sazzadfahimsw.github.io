import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type PanelProps = {
  id: string;
  title: string;
  lead?: string;
  className?: string;
  children: ReactNode;
};

export function Panel({ id, title, lead, className = "", children }: PanelProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`x-band ${className}`}>
      <div className="x-panel">
        <Reveal>
          <h2 id={`${id}-title`} className="x-h2">
            {title}
          </h2>
          {lead ? <p className="x-sublead">{lead}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
