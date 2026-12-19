"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, ArrowRight, Mail } from "lucide-react";
import { links, profile } from "@/lib/data";

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

const dot = (
  <span className="relative flex h-2 w-2" aria-hidden="true">
    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
  </span>
);

const secondary =
  "inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/50";

export default function Hero() {
  return (
    <section id="top" className="pt-24 pb-14 lg:pt-32 lg:pb-20">
      <motion.div
        className="mx-auto grid max-w-6xl items-center gap-6 px-5 sm:px-8 lg:max-h-[70vh] lg:min-h-[28rem] lg:grid-cols-[1fr_280px] lg:gap-14"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
      >
        <motion.div variants={item} className="order-1 lg:order-2 lg:justify-self-end">
          <div className="relative h-28 w-28 overflow-hidden rounded-full border border-border lg:h-[350px] lg:w-[280px] lg:rounded-2xl">
            <Image
              src="/images/Profile.png"
              alt="Muhammad Khalil"
              fill
              priority
              sizes="(min-width: 1024px) 280px, 112px"
              className="object-cover"
            />
          </div>
        </motion.div>

        <div className="order-2 lg:order-1">
          <motion.p
            variants={item}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1 text-sm text-muted"
          >
            {dot}
            Open to full-time roles | {profile.location}
          </motion.p>

          <motion.h1 variants={item} className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </motion.h1>

          <motion.div variants={item} className="mt-3">
            <p className="text-xl font-medium text-fg sm:text-2xl">{profile.title}</p>
            <p className="mt-1 text-lg font-medium text-accent">{profile.focus}</p>
          </motion.div>

          <motion.p variants={item} className="mt-5 max-w-2xl leading-relaxed text-muted">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              View Projects <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href={links.cv} download="MuhammadKhalil_Resume.pdf" className={secondary}>
              <Download size={16} aria-hidden="true" /> Download CV
            </a>
            <a href="#contact" className={secondary}>
              <Mail size={16} aria-hidden="true" /> Contact Me
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
