import { links, profile } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-border py-5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-muted sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </p>
        <div className="flex items-center gap-4">
          <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="hover:text-accent">
            <GithubIcon className="h-4 w-4" />
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="hover:text-accent">
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a href="#top" className="hover:text-accent">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
