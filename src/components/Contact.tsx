import { profile } from "@/data/profile";
import { ButtonLink } from "./Button";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-bg-alt py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 shadow-[var(--shadow-card)] sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/10 blur-3xl"
          />
          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <p className="kicker">Contact</p>
              <h2 id="contact-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-[2.1rem]">
                Hiring for a backend or .NET role?
              </h2>
              <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-fg-2">
                I&apos;m open to roles in Bangladesh or remote with teams in Australia, Europe or the US. Email is the fastest way to reach me.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-5 inline-block font-mono text-[15px] text-accent-fg underline-offset-4 hover:underline"
              >
                {profile.email}
              </a>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <ButtonLink variant="primary" href={`mailto:${profile.email}`}>
                <MailIcon />
                Email me
              </ButtonLink>
              <ButtonLink href={profile.resumeHref} external>
                <DownloadIcon />
                Resume (PDF)
              </ButtonLink>
              <ButtonLink href={profile.linkedin} external>
                <LinkedInIcon />
                LinkedIn
              </ButtonLink>
              <ButtonLink href={profile.github} external>
                <GitHubIcon />
                GitHub
              </ButtonLink>
              <ButtonLink href={`tel:${profile.phone}`} className="sm:col-span-2">
                <PhoneIcon />
                {profile.phoneDisplay}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
