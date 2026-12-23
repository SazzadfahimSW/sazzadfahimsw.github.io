import { facts, profile } from "@/data/profile";
import { featuredProject } from "@/data/projects";
import { BenchmarkCard } from "./BenchmarkCard";
import { ButtonLink } from "./Button";
import { DownloadIcon, GitHubIcon, GlobeIcon, LinkedInIcon, MailIcon, PinIcon } from "./Icons";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-6 sm:pt-20 lg:pb-20 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-x-14 lg:gap-y-8">
          <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-ok/25 bg-ok-soft px-3 py-1 text-[13px] font-medium text-ok">
              <span className="animate-pulse-dot size-1.5 rounded-full bg-ok" />
              {profile.status}
            </p>
            <h1 className="animate-fade-up mt-6 text-[2.6rem] font-bold leading-[1.05] tracking-[-0.03em] [animation-delay:60ms] sm:text-6xl">
              {profile.name}
            </h1>
            <p className="animate-fade-up mt-5 text-xl font-medium leading-snug text-fg [animation-delay:120ms] sm:text-[1.4rem]">
              {profile.roleLead} <span className="text-accent-fg">{profile.roleFocus}</span>
            </p>
            <p className="animate-fade-up mt-5 max-w-xl text-[17px] leading-relaxed text-fg-2 [animation-delay:180ms]">
              {profile.intro}
              {profile.introHighlight ? <> <strong className="font-semibold text-fg">{profile.introHighlight}</strong></> : null}
            </p>
            <div className="animate-fade-up mt-8 grid grid-cols-2 gap-2.5 [animation-delay:240ms] sm:flex sm:flex-wrap">
              <ButtonLink variant="primary" href={profile.resumeHref} external>
                <DownloadIcon />
                Download resume
              </ButtonLink>
              <ButtonLink href={`mailto:${profile.email}`}>
                <MailIcon />
                Email me
              </ButtonLink>
              <ButtonLink href={profile.github} external>
                <GitHubIcon />
                GitHub
              </ButtonLink>
              <ButtonLink href={profile.linkedin} external>
                <LinkedInIcon />
                LinkedIn
              </ButtonLink>
            </div>
            <div className="animate-fade-up mt-7 flex flex-col gap-2 text-sm text-fg-3 [animation-delay:300ms] sm:flex-row sm:gap-6 [&_svg]:size-4">
              <span className="inline-flex items-center gap-2">
                <PinIcon />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <GlobeIcon />
                {profile.remote}
              </span>
            </div>
          </div>
          <div className="animate-fade-up order-first -mb-4 lg:order-none lg:col-start-2 lg:row-start-1 lg:mb-0 lg:self-end lg:justify-self-center">
            <picture className="block size-28 overflow-hidden rounded-full border border-line bg-surface shadow-[var(--shadow-card)] ring-4 ring-bg sm:size-32 lg:size-52">
              <source srcSet="/headshot.webp?v=4" type="image/webp" />
              <img
                src="/headshot.jpg?v=4"
                alt={`Photo of ${profile.name}`}
                width={380}
                height={380}
                fetchPriority="high"
                decoding="async"
                className="size-full object-cover"
              />
            </picture>
          </div>
          <div className="animate-fade-up [animation-delay:200ms] lg:col-start-2 lg:row-start-2 lg:self-start">
            <BenchmarkCard benchmark={featuredProject.benchmark} />
          </div>
        </div>

        <dl className="animate-fade-up mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface [animation-delay:360ms] lg:grid-cols-4">
          {facts.map((fact, i) => (
            <div
              key={fact.label}
              className={`px-5 py-5 sm:px-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${
                i >= 2 ? "border-t border-line lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="sr-only">{fact.label}</dt>
              <dd>
                <span className="block text-lg font-semibold tracking-tight sm:text-xl">{fact.value}</span>
                <span className="mt-1 block text-[13.5px] text-fg-3">{fact.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
