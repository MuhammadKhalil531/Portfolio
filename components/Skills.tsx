import { additionalSkills, skills } from "@/lib/data";
import { Reveal, Section, SectionHeading, Tag } from "./ui";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="Tools I build with"
        lead="TypeScript across the stack, with most of my depth on the backend and in AI integration."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.04}>
            <div className="card h-full p-5">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <g.icon size={16} aria-hidden="true" />
                </span>
                <h3 className="text-sm font-semibold">{g.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-4">
        <div className="flex flex-wrap items-center gap-1.5 text-muted">
          <span className="mr-1 text-xs font-medium">Also worked with</span>
          {additionalSkills.map((t) => (
            <span key={t} className="rounded-md border border-border px-2 py-0.5 text-[11px]">
              {t}
            </span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
