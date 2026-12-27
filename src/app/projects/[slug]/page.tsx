import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { ProductMockup } from "@/components/mockups/ProductMockup";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { getProject, projects, type ConfirmField } from "@/content/projects";
import { site } from "@/content/profile";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.name} — ${project.descriptor}`;
  return {
    title,
    description: `${project.overview} A case study by Yash Chauhan, Software Engineer.`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title, description: project.overview, url: `/projects/${project.slug}`, type: "article" },
  };
}

function ToConfirm({ show }: { show: boolean }) {
  if (!show) return null;
  return <span className="chip chip-dashed !py-0.5">To confirm</span>;
}

function Block({
  title,
  confirm,
  children,
}: {
  title: string;
  confirm?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border py-8 md:grid md:grid-cols-12 md:gap-8" aria-label={title}>
      <h2 className="eyebrow flex flex-wrap items-center gap-3 md:col-span-3">
        {title} <ToConfirm show={!!confirm} />
      </h2>
      <div className="mt-4 md:col-span-9 md:mt-0">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const needs = (f: ConfirmField) => project.toConfirm.includes(f);

  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.overview,
    url: `${site.url}/projects/${project.slug}`,
    author: { "@type": "Person", name: "Yash Chauhan", url: site.url },
  };

  return (
    <>
      <Nav homeOnly={false} />
      <main id="main" className="pt-[var(--nav-h)]">
        <article className="section-y !pt-16 md:!pt-24">
          <div className="container-x">
            <Reveal>
              <Link href="/#projects" className="eyebrow inline-flex items-center gap-2 hover:text-fg">
                <ArrowLeft className="size-3.5" aria-hidden="true" /> All projects
              </Link>
            </Reveal>

            <header className="mt-8 grid gap-6 md:grid-cols-12">
              <div className="md:col-span-8">
                <Reveal>
                  <p className="eyebrow">
                    <span className="text-accent">{project.index}</span> — {project.category}
                  </p>
                </Reveal>
                <Reveal delay={60}>
                  <h1 className="h1 mt-4">{project.name}</h1>
                </Reveal>
                <Reveal delay={120}>
                  <p className="lead mt-4">{project.descriptor}</p>
                </Reveal>
              </div>
            </header>

            <Reveal delay={150} className="mt-12">
              <ProductMockup variant={project.mockup} name={project.name} />
              <p className="mt-3 text-sm text-muted">
                Representative illustration of the kind of interface — not a screenshot of the product.
              </p>
            </Reveal>

            <div className="mt-16">
              <Block title="Overview">
                <p className="lead !text-fg">{project.overview}</p>
              </Block>
              <Block title="Purpose">
                <p className="lead">{project.purpose}</p>
              </Block>
              <Block title="Functionality" confirm={needs("functionality")}>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.functionality.map((f) => (
                    <li key={f} className="card p-4">
                      {f}
                    </li>
                  ))}
                </ul>
              </Block>
              <Block title="User roles" confirm={needs("roles")}>
                {project.roles.length ? (
                  <ul className="flex flex-wrap gap-2.5">
                    {project.roles.map((r) => (
                      <li key={r} className="chip !px-4 !py-2 text-base">
                        {r}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="chip chip-dashed">User roles for this project — to be added</p>
                )}
              </Block>
              <Block title="Key features" confirm={needs("features")}>
                <ul className="grid gap-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </Block>
              <Block title="Technologies" confirm={needs("technologies")}>
                {project.technologies.length ? (
                  <ul className="flex flex-wrap gap-2.5">
                    {project.technologies.map((t) => (
                      <li key={t} className="chip !px-4 !py-2">
                        {t}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="chip chip-dashed">Technologies used on this project — to be added</p>
                )}
              </Block>
              <Block title="My contribution" confirm={needs("contribution")}>
                {project.contribution ? (
                  <p className="lead !text-fg">{project.contribution}</p>
                ) : (
                  <p className="chip chip-dashed">Describe your role and contribution — to be added</p>
                )}
              </Block>
            </div>

            <nav aria-label="More projects" className="mt-16 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
              <Link href={`/projects/${prev.slug}`} className="card card-lift group p-6">
                <span className="eyebrow inline-flex items-center gap-2">
                  <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous
                </span>
                <span className="h3 mt-2 block">{prev.name}</span>
              </Link>
              <Link href={`/projects/${next.slug}`} className="card card-lift group p-6 sm:text-right">
                <span className="eyebrow inline-flex items-center gap-2">
                  Next <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
                <span className="h3 mt-2 block">{next.name}</span>
              </Link>
            </nav>

            <div className="mt-12 flex flex-wrap gap-3">
              <ButtonLink href="/#contact">Let’s Connect</ButtonLink>
              <ButtonLink href="/#projects" variant="ghost">
                Back to projects
              </ButtonLink>
            </div>
          </div>
        </article>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
