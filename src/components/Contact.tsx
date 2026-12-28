import { profile } from "@/data/profile";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./Icons";
import { Panel } from "./Panel";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <Panel id="contact" title="Get in touch" className="x-contact">
      <Reveal>
        <p className="x-sublead">
          I&apos;m open to backend and .NET roles in Bangladesh or remote with teams in Australia, Europe or the US. Email
          is the fastest way to reach me.
        </p>
        <a className="x-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="x-contact-btns">
          <a className="x-btn" href={`mailto:${profile.email}`}>
            <MailIcon />
            Email me
          </a>
          <a className="x-btn x-btn-2" href={profile.resumeHref} target="_blank" rel="noopener noreferrer">
            <DownloadIcon />
            Resume
          </a>
          <a className="x-btn x-btn-2" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedInIcon />
            LinkedIn
          </a>
          <a className="x-btn x-btn-2" href={profile.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon />
            GitHub
          </a>
          <a className="x-btn x-btn-2" href={`tel:${profile.phone}`}>
            <PhoneIcon />
            {profile.phoneDisplay}
          </a>
        </div>
      </Reveal>
    </Panel>
  );
}
