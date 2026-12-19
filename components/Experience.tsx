"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { experienceAreas, work, type WorkEntry } from "@/lib/data";
import { Logo, Reveal, Section, SectionHeading, Tag } from "./ui";

const SHOWN = 3;

function Entry({ w, id }: { w: WorkEntry; id: string }) {
  const [open, setOpen] = useState(false);
  const rest = w.points.slice(SHOWN);
  const bullet = (p: string) => <li key={p}>{p}</li>;

  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-semibold">{w.org}</h3>
        <p className="text-xs font-semibold tracking-wide text-accent uppercase">{w.period}</p>
      </div>
      <p className="text-sm text-fg">
        {w.role} <span className="text-muted">· {w.location}</span>
      </p>

      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm marker:text-accent">
        {w.points.slice(0, SHOWN).map(bullet)}
      </ul>
      <AnimatePresence initial={false}>
        {open && rest.length > 0 && (
          <motion.ul
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="list-disc space-y-1 overflow-hidden pl-5 pt-1 text-sm marker:text-accent"
          >
            {rest.map(bullet)}
          </motion.ul>
        )}
      </AnimatePresence>
      {rest.length > 0 && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          {open ? "Show less" : `Show ${rest.length} more`}
          <ChevronDown
            size={14}
            aria-hidden="true"
            className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
      )}

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
        {w.tech.map((t) => (
          <li key={t}>
            <Tag>{t}</Tag>
          </li>
        ))}
      </ul>

      {w.sites && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Sites at ${w.org}`}>
          {w.sites.map((s) => (
            <li key={s.slug}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 rounded-lg border border-border bg-surface-2 py-1.5 pr-3 pl-1.5 transition-colors hover:border-accent/50"
              >
                <Logo slug={s.slug} name={s.name} />
                <span className="leading-tight">
                  <span className="block text-sm font-medium text-fg">{s.name}</span>
                  <span className="block text-xs text-muted">{s.domain}</span>
                </span>
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="text-muted transition-colors group-hover:text-accent"
                />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Work on professional teams"
        lead="Production software I've contributed to for companies and their clients."
      />
      <ol className="relative space-y-4 border-l border-border pl-6">
        {work.map((w, i) => (
          <li key={`${w.org}-${w.period}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-6 -left-[31px] h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg"
            />
            <Reveal delay={Math.min(i, 3) * 0.04}>
              <Entry w={w} id={`exp-more-${i}`} />
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-8">
        <h3 className="mb-3 text-sm font-semibold">Areas of professional work</h3>
        <ul className="flex flex-wrap gap-1.5">
          {experienceAreas.map((a) => (
            <li key={a}>
              <Tag>{a}</Tag>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
