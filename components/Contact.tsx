import { ArrowUpRight, Download, Mail } from "lucide-react";
import { links } from "@/lib/data";
import { GithubIcon, LinkedinIcon, Reveal, Section, SectionHeading } from "./ui";

const cards = [
  { label: "Email", value: links.email, href: `mailto:${links.email}`, icon: <Mail size={18} aria-hidden="true" /> },
  { label: "LinkedIn", value: "Connect with me", href: links.linkedin, icon: <LinkedinIcon className="h-[18px] w-[18px]" />, external: true },
  { label: "GitHub", value: "MuhammadKhalil531", href: links.github, icon: <GithubIcon className="h-[18px] w-[18px]" />, external: true },
  { label: "CV", value: "Download as PDF", href: links.cv, icon: <Download size={18} aria-hidden="true" />, download: "MuhammadKhalil_Resume.pdf" },
];

export default function Contact() {
  return (
    <Section id="contact">
      <SectionHeading
        center
        eyebrow="Contact"
        title={
          <>
            Have a role or a project in mind? <span className="text-accent">Let&apos;s talk.</span>
          </>
        }
        lead="I'm looking for full-stack and backend roles where I can own features from design to production."
      />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.04}>
            <a
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              {...(c.download ? { download: "MuhammadKhalil_Resume.pdf" } : {})}
              className="card group flex h-full items-center gap-3 p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                {c.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-fg">{c.label}</span>
                <span className="block truncate text-xs text-muted">{c.value}</span>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" className="hidden text-muted transition-colors group-hover:text-accent sm:block" />
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
