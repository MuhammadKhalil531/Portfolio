import { about, aboutFacts } from "@/lib/data";
import { Reveal, Section, SectionHeading } from "./ui";

export default function About() {
  const paragraphs = [about[0], `${about[1]} ${about[2]}`];
  return (
    <Section id="about">
      <SectionHeading eyebrow="About" title="Engineering the parts that hold a product together" />
      <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
        <div className="space-y-4 leading-relaxed lg:col-span-3">
          {paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="lg:col-span-2">
          <dl className="card grid gap-4 p-5 hover:translate-y-0">
            {aboutFacts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs font-semibold tracking-wide text-accent uppercase">{f.label}</dt>
                <dd className="mt-0.5 text-sm text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
