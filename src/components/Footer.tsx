import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-fg-3">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Built with Next.js, TypeScript and Tailwind CSS · Hosted on GitHub Pages</p>
      </div>
    </footer>
  );
}
