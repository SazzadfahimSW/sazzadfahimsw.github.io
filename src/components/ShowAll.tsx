"use client";

import { Children, useState, type ReactNode } from "react";
import { ChevronDownIcon } from "./Icons";

export function ShowAll({ children, limit = 4 }: { children: ReactNode; limit?: number }) {
  const items = Children.toArray(children);
  const [open, setOpen] = useState(false);
  const shown = open ? items : items.slice(0, limit);
  return (
    <>
      <div className="x-cards">{shown}</div>
      {items.length > limit ? (
        <button type="button" className="x-showall" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? "Show fewer" : `Show all projects (${items.length})`}
          <ChevronDownIcon />
        </button>
      ) : null}
    </>
  );
}
