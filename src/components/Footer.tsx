import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-fg-3">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a
          href={`${profile.github}/sazzadfahimsw.github.io`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit underline-offset-4 transition-colors hover:text-fg hover:underline"
        >
          View source
        </a>
      </div>
    </footer>
  );
}
