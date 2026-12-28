"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import {
  BadgeIcon,
  BoxIcon,
  BriefcaseIcon,
  ChatIcon,
  ClockIcon,
  CloseIcon,
  CodeIcon,
  FileIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MenuIcon,
  UserIcon,
} from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

const sideItems = [
  { id: "about", label: "About", Icon: UserIcon },
  { id: "projects", label: "Projects", Icon: BriefcaseIcon },
  { id: "shipped", label: "Shipped", Icon: BoxIcon },
  { id: "experience", label: "Experience", Icon: ClockIcon },
  { id: "skills", label: "Skills", Icon: CodeIcon },
  { id: "credentials", label: "Credentials", Icon: BadgeIcon },
  { id: "contact", label: "Contact", Icon: ChatIcon },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const item of sideItems) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`x-top no-print ${scrolled ? "is-scrolled" : ""}`}>
        <div className="x-top-l">
          <button
            type="button"
            className="x-ib x-menu"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="x-side"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
          <ThemeToggle />
        </div>
        <nav className="x-soc" aria-label="Profiles">
          <a className="x-ib" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a className="x-ib" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a className="x-ib" href={`mailto:${profile.email}`} aria-label="Email">
            <MailIcon />
          </a>
        </nav>
        <a className="x-hire" href="#contact">
          Hire me
        </a>
      </header>
      {open ? <div className="x-scrim" aria-hidden="true" onClick={() => setOpen(false)} /> : null}
      <aside id="x-side" className={`x-side no-print ${open ? "is-open" : ""}`} aria-label="Sections">
        <button type="button" className="x-ib x-side-close" aria-label="Close menu" onClick={() => setOpen(false)}>
          <CloseIcon />
        </button>
        {sideItems.map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "is-active" : ""}
            aria-current={active === id ? "true" : undefined}
            onClick={() => setOpen(false)}
          >
            <Icon />
            <span>{label}</span>
          </a>
        ))}
        <a href={profile.resumeHref} target="_blank" rel="noopener noreferrer">
          <FileIcon />
          <span>Resume</span>
        </a>
      </aside>
    </>
  );
}
