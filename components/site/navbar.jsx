"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { profile } from "@/lib/data";
import { EASE } from "@/components/site/reveal";
import Image from "next/image";

const links = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Writing", id: "writing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.01, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[110]">
        <div className="container-x">
          <div
            className={`mt-3 flex h-14 items-center justify-between rounded-full border px-3 transition-all duration-500 sm:px-4 ${
              scrolled
                ? "border-white/[0.09] bg-[#09090c]/80 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
                : "border-transparent bg-transparent"
            }`}
          >
            <a
              href="#top"
              className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2"
              aria-label={`${profile.shortName}: back to top`}
            >
              <span className="relative grid h-8 w-8 place-items-center text-[13px] font-semibold tracking-tight transition-colors group-hover:border-lime/50 group-hover:text-lime">
                <Image src="/Logo.png" alt={profile.name} fill />
              </span>
              <span className="text-[15px] font-medium tracking-tight">
                samy<span className="text-lime">.</span>
              </span>
            </a>

            <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full lg:flex">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] transition-colors ${
                    active === link.id
                      ? "text-foreground"
                      : "text-white/55 hover:text-foreground"
                  }`}
                >
                  {active === link.id ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-white/[0.08] bg-white/[0.06]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  ) : null}
                  <span className="relative z-10">{link.label}</span>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-1.5">
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-[13px] text-white/60 transition-colors hover:text-foreground sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" />
                Résumé
              </a>
              <a
                href="#contact"
                className="hidden items-center gap-1 rounded-full bg-lime px-4 py-2 text-[13px] font-semibold text-black transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] sm:inline-flex"
              >
                Let&apos;s talk
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="grid h-9 w-9 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white lg:hidden"
                aria-label="Open menu"
                aria-expanded={open}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[130] flex flex-col bg-[#07070a]/[0.97] backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container-x flex h-20 items-center justify-between">
              <a
                href="#top"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5"
                aria-label="Back to top"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-[13px] font-semibold">
                  S
                </span>
                <span className="text-[15px] font-medium tracking-tight">
                  samy<span className="text-lime">.</span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/80"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="container-x flex flex-1 flex-col justify-center gap-1">
              {links.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 + index * 0.06,
                    duration: 0.6,
                    ease: EASE,
                  }}
                  className="group flex items-baseline gap-4 border-b border-white/[0.07] py-4"
                >
                  <span className="font-mono text-[11px] text-white/30">
                    0{index + 1}
                  </span>
                  <span className="text-4xl font-medium tracking-[-0.04em] text-white/90 transition-colors group-hover:text-lime">
                    {link.label}
                  </span>
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.6, ease: EASE }}
                className="mt-8 flex flex-wrap gap-2"
              >
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-black"
                >
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/80"
                >
                  <Download className="h-4 w-4" />
                  Résumé
                </a>
              </motion.div>
            </nav>

            <div className="container-x flex items-center justify-between py-8 text-xs text-white/40">
              <span>{profile.email}</span>
              <span>{profile.location}</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
