import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="x-foot">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <a href={`${profile.github}/sazzadfahimsw.github.io`} target="_blank" rel="noopener noreferrer">
        View source
      </a>
    </footer>
  );
}
