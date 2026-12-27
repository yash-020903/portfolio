import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { profile } from "@/content/profile";
import { ContactForm } from "./ContactForm";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, external: false },
  { label: "LinkedIn", value: "yash-chauhan-209132229", href: profile.linkedin, Icon: LinkedinIcon, external: true },
  { label: "GitHub", value: "yash-020903", href: profile.github, Icon: GithubIcon, external: true },
];

export function Contact() {
  return (
    <Section
      id="contact"
      index="07"
      eyebrow="Contact"
      title="Let’s build something worth shipping."
      lead="Hiring, collaborating, or just saying hello — I’d be glad to hear from you."
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <ul className="space-y-3">
            {links.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card card-lift flex items-center gap-4 p-5"
                  aria-label={external ? `${label}: ${value} (opens in a new tab)` : `${label}: ${value}`}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="eyebrow block">{label}</span>
                    <span className="block truncate font-medium">{value}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="card flex items-center gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="eyebrow block">Location</span>
                <span className="block font-medium">{profile.location}</span>
              </span>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
