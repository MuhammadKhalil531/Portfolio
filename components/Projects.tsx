"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Layers, LayoutGrid, Network, type LucideIcon } from "lucide-react";
import { alsoBuilt, featuredProjects, type FlowStep as FlowStepData, type IconText, type Project } from "@/lib/data";
import { Reveal, Section } from "./ui";

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const chipV: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};
const connV: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2 } },
};
const dotH: Variants = {
  hidden: { opacity: 0, left: "0%" },
  show: { opacity: [0, 1, 1, 0], left: ["0%", "100%"], transition: { duration: 0.6, delay: 0.1 } },
};
const dotV: Variants = {
  hidden: { opacity: 0, top: "0%" },
  show: { opacity: [0, 1, 1, 0], top: ["0%", "100%"], transition: { duration: 0.6, delay: 0.1 } },
};

/** Animated architecture flow. `row` flows horizontally from the sm breakpoint up; otherwise always vertical. */
function Flow({ steps, row = false }: { steps: FlowStepData[]; row?: boolean }) {
  const reduced = useReducedMotion();
  const label = `Flow: ${steps.map((s, i) => (i ? `then ${s.label}` : s.label)).join(", ")}.`;

  return (
    <div>
      <p className="sr-only">{label}</p>
      <motion.ol
        aria-hidden="true"
        variants={list}
        initial={reduced ? "show" : "hidden"}
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className={row ? "flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center" : "flex flex-col items-start"}
      >
        {steps.map((s, i) => (
          <FlowStep key={s.label} step={s} last={i === steps.length - 1} row={row} animate={!reduced} />
        ))}
      </motion.ol>
    </div>
  );
}

function FlowStep({
  step,
  last,
  row,
  animate,
}: {
  step: FlowStepData;
  last: boolean;
  row: boolean;
  animate: boolean;
}) {
  const line = "relative bg-muted/40 after:absolute after:content-['']";
  return (
    <>
      <motion.li
        variants={chipV}
        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-2 px-2.5 py-1 text-[12px] font-medium text-fg"
      >
        <step.icon size={14} aria-hidden="true" className="shrink-0 text-accent" />
        {step.label}
      </motion.li>
      {!last && (
        <>
          {/* vertical connector */}
          <motion.li
            variants={connV}
            className={`${line} ml-4 h-5 w-px after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:border-x-4 after:border-t-4 after:border-x-transparent after:border-t-muted/60 ${
              row ? "sm:hidden" : ""
            }`}
          >
            {animate && (
              <motion.span
                variants={dotV}
                className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent"
              />
            )}
          </motion.li>
          {/* horizontal connector */}
          {row && (
            <motion.li
              variants={connV}
              className={`${line} mx-1 hidden h-px w-7 after:top-1/2 after:right-0 after:-translate-y-1/2 after:border-y-4 after:border-l-4 after:border-y-transparent after:border-l-muted/60 sm:block`}
            >
              {animate && (
                <motion.span
                  variants={dotH}
                  className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent"
                />
              )}
            </motion.li>
          )}
        </>
      )}
    </>
  );
}

function IconTile({ icon: Icon, size = 44, iconSize = 22 }: { icon: LucideIcon; size?: number; iconSize?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="flex shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent ring-1 ring-accent/20 transition-transform duration-200 group-hover:-rotate-4 group-hover:scale-[1.06]"
    >
      <Icon size={iconSize} />
    </span>
  );
}

function Header({ p, big = false }: { p: Project; big?: boolean }) {
  return (
    <div className="flex items-start gap-3.5">
      <IconTile icon={p.icon} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <h3 className={`font-semibold ${big ? "text-2xl" : "text-xl"}`}>{p.name}</h3>
          {p.status && (
            <span className="shrink-0 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">
              {p.status}
            </span>
          )}
        </div>
        <p className="text-sm font-medium text-accent">
          {p.tagline}
          {p.alias && <span className="ml-2 font-normal text-muted">({p.alias})</span>}
        </p>
      </div>
    </div>
  );
}

function Highlights({ items }: { items: IconText[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((h) => (
        <li key={h.text} className="flex items-start gap-3 text-sm">
          <span
            aria-hidden="true"
            className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent"
          >
            <h.icon size={16} />
          </span>
          <span className="pt-0.5 text-fg/90">{h.text}</span>
        </li>
      ))}
    </ul>
  );
}

function Stack({ p }: { p: Pick<Project, "architecture" | "tech"> }) {
  return (
    <div className="space-y-3">
      {p.architecture && (
        <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
          <Network size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
          <span>
            <span className="font-semibold tracking-wide text-muted uppercase">Architecture: </span>
            {p.architecture}
          </span>
        </p>
      )}
      <div>
        <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-muted uppercase">
          <Layers size={12} aria-hidden="true" />
          Tech stack
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <li
              key={t}
              className="rounded-md bg-surface-2 px-2 py-0.5 text-[11px] font-medium text-fg/80"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const cardCls =
  "group rounded-2xl border border-border bg-surface p-6 transition-[border-color,transform] duration-200 hover:-translate-y-px hover:border-accent/40";

function HeroCard({ p }: { p: Project }) {
  return (
    <article className={`${cardCls} grid gap-6 lg:grid-cols-2 lg:gap-8`}>
      <div className="flex flex-col gap-5">
        <Header p={p} big />
        <p className="leading-relaxed">{p.summary}</p>
        <Highlights items={p.highlights} />
        <div className="mt-auto">
          <Stack p={p} />
        </div>
      </div>
      <div className="relative overflow-hidden rounded-xl border border-border bg-surface-2 p-5">
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full text-border">
          <defs>
            <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
        <div className="relative flex h-full flex-col justify-center">
          <p className="mb-4 text-xs font-semibold tracking-wide text-muted uppercase">How it works</p>
          {p.flow && <Flow steps={p.flow} />}
        </div>
      </div>
    </article>
  );
}

function Pills({ items }: { items: { label: string; icon: LucideIcon }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((b) => (
        <li
          key={b.label}
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-2 px-2.5 py-1 text-[12px] font-medium text-fg"
        >
          <b.icon size={14} aria-hidden="true" className="shrink-0 text-accent" />
          {b.label}
        </li>
      ))}
    </ul>
  );
}

function StdCard({ p, row = false }: { p: Project; row?: boolean }) {
  return (
    <article className={`${cardCls} flex h-full flex-col gap-5`}>
      <Header p={p} />
      <p className="text-sm leading-relaxed">{p.summary}</p>
      {p.flow && <Flow steps={p.flow} row={row} />}
      {p.badges && <Pills items={p.badges} />}
      <Highlights items={p.highlights} />
      <div className="mt-auto">
        <Stack p={p} />
      </div>
    </article>
  );
}

function WideCard({ p }: { p: Project }) {
  return (
    <article className={`${cardCls} flex flex-col gap-5`}>
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-8">
        <div className="flex flex-col gap-3">
          <Header p={p} />
          <p className="text-sm leading-relaxed">{p.summary}</p>
        </div>
        <div className="flex items-center">
          {p.flow && <Flow steps={p.flow} row />}
        </div>
      </div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <Highlights items={p.highlights} />
        <Stack p={p} />
      </div>
    </article>
  );
}

export default function Projects() {
  const [hero, elmora, zaypi, doctrain] = featuredProjects;
  return (
    <Section id="projects">
      <Reveal className="mb-8 max-w-3xl">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-accent uppercase">
          <LayoutGrid size={14} aria-hidden="true" />
          Selected work
        </p>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Products I&apos;ve engineered end to end
        </h2>
        <p className="mt-2 text-muted">
          Systems I designed and built myself, from architecture and data model to APIs, interfaces and deployment.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-6">
        <Reveal className="lg:col-span-6">
          <HeroCard p={hero} />
        </Reveal>
        <Reveal className="lg:col-span-4">
          <StdCard p={elmora} row />
        </Reveal>
        <Reveal className="lg:col-span-2">
          <StdCard p={zaypi} />
        </Reveal>
        <Reveal className="lg:col-span-6">
          <WideCard p={doctrain} />
        </Reveal>
      </div>

      <div className="mt-12">
        <h3 className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">Also built</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {alsoBuilt.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.05}>
              <div className="group flex h-full gap-3.5 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent/40">
                <IconTile icon={a.icon} size={36} iconSize={18} />
                <div>
                <h4 className="font-medium text-fg">{a.name}</h4>
                <p className="mt-1 text-sm text-muted">{a.line}</p>
                <div className="mt-3">
                  <Stack p={{ tech: a.tech }} />
                </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
