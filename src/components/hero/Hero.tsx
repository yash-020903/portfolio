import { ArrowRight, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/content/profile";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Parallax } from "@/components/motion/Parallax";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate min-h-[100svh] overflow-hidden pt-[var(--nav-h)]">
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="bg-grid absolute inset-0" />
        <Parallax speed={0.12} className="absolute inset-0">
          <div className="glow -right-24 top-10 size-[34rem]" style={{ background: "var(--glow-a)" }} />
        </Parallax>
        <Parallax speed={-0.06} className="absolute inset-0">
          <div className="glow -left-24 bottom-0 size-[26rem]" style={{ background: "var(--glow-b)" }} />
        </Parallax>
      </div>

      <div className="container-x grid min-h-[calc(100svh-var(--nav-h))] items-center gap-6 py-10 lg:grid-cols-12 lg:py-0">
        {/* 3D centrepiece — decorative, pointer-events none so it never blocks text or navigation */}
        <div className="pointer-events-none relative order-first h-[44svh] min-h-[18rem] lg:absolute lg:inset-y-0 lg:right-0 lg:order-none lg:h-auto lg:w-[52%]">
          <HeroVisual />
        </div>

        <div className="relative z-10 flex flex-col justify-center lg:col-span-8 lg:py-24">
          <Reveal eager>
            <p className="eyebrow flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>{profile.role}</span>
              <span aria-hidden="true" className="h-px w-8 bg-border-strong" />
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" aria-hidden="true" /> Ahmedabad, India
              </span>
            </p>
          </Reveal>

          <h1 id="hero-title" className="display mt-6 uppercase">
            <span className="sr-only">Yash Chauhan, Software Engineer</span>
            <span aria-hidden="true" className="block">
              <Reveal eager as="span" variant="split" className="block">
                <SplitText text="Yash" />
              </Reveal>
              <Reveal eager as="span" variant="split" className="block" delay={120}>
                <SplitText text="Chauhan" offset={1} />
              </Reveal>
            </span>
          </h1>

          <Reveal eager delay={250} className="mt-8 max-w-2xl">
            <p className="h3 text-balance">
              {profile.headline[0]} <span className="text-accent">{profile.headline[1]}</span>
            </p>
            <p className="lead mt-5 max-w-xl">{profile.intro}</p>
          </Reveal>

          <Reveal eager delay={350} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/#projects">
              View Projects <ArrowRight className="btn-icon size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/#contact" variant="ghost">
              Let’s Connect
            </ButtonLink>
            <span className="mx-1 hidden h-6 w-px bg-border-strong sm:block" aria-hidden="true" />
            <ul className="flex items-center gap-2">
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="grid size-12 place-items-center rounded-full border border-border-strong bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <LinkedinIcon className="size-5" />
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="grid size-12 place-items-center rounded-full border border-border-strong bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <GithubIcon className="size-5" />
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
