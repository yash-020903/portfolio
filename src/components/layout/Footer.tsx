import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { nav, profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="h3">{profile.name}</p>
          <p className="prose-muted mt-2 max-w-xs">
            {profile.role} · {profile.location}
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
            {nav.map((n) => (
              <li key={n.id}>
                <Link href={n.href} className="inline-flex min-h-9 items-center text-muted transition-colors hover:text-fg">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex items-start gap-2 md:col-span-3 md:justify-end">
          <li>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="grid size-11 place-items-center rounded-full border border-border-strong bg-surface hover:border-accent hover:text-accent">
              <Mail className="size-5" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="grid size-11 place-items-center rounded-full border border-border-strong bg-surface hover:border-accent hover:text-accent">
              <LinkedinIcon className="size-5" />
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="grid size-11 place-items-center rounded-full border border-border-strong bg-surface hover:border-accent hover:text-accent">
              <GithubIcon className="size-5" />
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-border">
        <p className="container-x py-6 text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. Designed and built with AI-assisted development.
        </p>
      </div>
    </footer>
  );
}
