"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { links, nav } from "@/lib/data";

const primaryBtn =
  "rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.theme = next ? "dark" : "light";
    } catch {}
    setIsDark(next);
  };

  const themeBtn = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="rounded-lg p-2 text-muted transition-colors duration-200 hover:text-fg"
    >
      <Sun size={18} aria-hidden="true" className="hidden dark:block" />
      <Moon size={18} aria-hidden="true" className="dark:hidden" />
    </button>
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = nav
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-bg/80 backdrop-blur-xl transition-colors duration-200 ${
        scrolled || open ? "border-border" : "border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 no-underline"
          aria-label="Muhammad Khalil, back to top"
        >
          <Image
            src="/images/Profile.png"
            alt=""
            width={34}
            height={34}
            priority
            className="h-[34px] w-[34px] shrink-0 rounded-full object-cover ring-2 ring-border transition-shadow duration-200 group-hover:ring-accent"
          />
          <span aria-hidden="true" className="hidden leading-tight min-[340px]:block">
            <span className="block text-[15px] font-semibold tracking-tight text-fg">
              Muhammad Khalil
            </span>
            <span className="hidden text-[12px] text-muted min-[400px]:block">Software Engineer</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                aria-current={active === n.href ? "true" : undefined}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  active === n.href ? "text-accent" : "text-muted"
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          {themeBtn}
          <a href={`mailto:${links.email}`} className={primaryBtn}>
            Get in touch
          </a>
        </div>

        <div className="flex items-center gap-1 md:hidden">
        {themeBtn}
        <button
          type="button"
          className="rounded-lg p-2 text-fg"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-bg md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 pb-5">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-3 font-medium hover:bg-accent-soft ${
                      active === n.href ? "text-accent" : "text-muted"
                    }`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a href={`mailto:${links.email}`} className={`block py-3 text-center ${primaryBtn}`}>
                  Get in touch
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
