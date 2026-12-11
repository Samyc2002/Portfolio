"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import { profile } from "@/lib/data";
import { EASE, MaskLine } from "@/components/site/reveal";
import Magnetic from "@/components/site/magnetic";
import Tilt from "@/components/site/tilt";

const socials = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "X", href: profile.x, icon: null },
  { label: "Instagram", href: profile.instagram, icon: Instagram },
  { label: "Medium", href: profile.medium, icon: null },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

const chips = [
  {
    label: `${profile.company} · SWE 2`,
    className: "left-[-8%] top-[16%] sm:left-[-14%]",
    delay: 0,
  },
  {
    label: "4+ years",
    className:
      "right-[-6%] top-[31%] sm:right-[-12%] lg:hidden xl:right-[-12%] xl:flex",
    delay: 0.6,
  },
  {
    label: "Full-stack",
    className: "bottom-[24%] left-[-6%] sm:left-[-12%]",
    delay: 1.2,
  },
  {
    label: "Backend leaning",
    className:
      "bottom-[10%] right-[-4%] sm:right-[-9%] lg:hidden xl:right-[-9%] xl:flex",
    delay: 1.8,
  },
];

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const visualRotate = useTransform(scrollYProgress, [0, 1], [0, 4]);
  const backdropY = useTransform(scrollYProgress, [0, 1], [0, 160]);

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(42);
  const spotlight = useMotionTemplate`radial-gradient(650px circle at ${pointerX}% ${pointerY}%, rgba(216,255,87,0.08), transparent 62%)`;

  function handlePointer(event) {
    if (reduce || !ref.current || event.pointerType === "touch") return;
    const bounds = ref.current.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 100);
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 100);
  }

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={handlePointer}
      className="relative isolate overflow-hidden pb-10 pt-28 sm:pt-32 lg:min-h-[100svh] lg:pb-16 lg:pt-36"
    >
      {/* Backdrop */}
      <motion.div
        aria-hidden="true"
        style={{ y: backdropY }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 grid-lines [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,black,transparent_75%)]" />
        <div className="absolute -left-40 top-[-10%] h-[520px] w-[520px] rounded-full bg-iris/20 blur-[130px] animate-aurora-one" />
        <div className="absolute -right-32 top-[8%] h-[460px] w-[460px] rounded-full bg-lime/10 blur-[130px] animate-aurora-two" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: spotlight }}
      />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
        <div className="relative">
          <motion.div
            data-reveal
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1.5 text-[12px] text-white/70 backdrop-blur"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
            </span>
            Software Engineer at {profile.company}
          </motion.div>

          <h1 className="mt-7 text-[clamp(3.1rem,9vw,5.6rem)] font-medium leading-[0.94] tracking-[-0.055em] lg:text-[clamp(3.2rem,7.2vw,5.6rem)]">
            <MaskLine delay={0.12}>I build</MaskLine>
            <MaskLine delay={0.2}>software that</MaskLine>
            <MaskLine delay={0.28} className="pb-[0.12em]">
              <span className="font-serif italic tracking-[-0.03em] text-lime">
                feels effortless.
              </span>
            </MaskLine>
          </h1>

          <motion.p
            data-reveal
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.46 }}
            className="mt-7 max-w-lg text-balance text-[15px] leading-relaxed text-muted-foreground sm:text-base"
          >
            Since 2020, I&apos;ve been turning complex systems into products
            people never have to think about, across payments, cloud security,
            and real-time collaboration.
          </motion.p>

          <motion.div
            data-reveal
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.56 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={0.18}>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-[14px] font-semibold text-black transition-all duration-300 hover:shadow-[0_12px_40px_-12px_rgba(216,255,87,0.55)]"
              >
                See my work
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-6 py-3.5 text-[14px] font-medium text-white/85 backdrop-blur transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
            >
              Hire me
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <motion.div
            data-reveal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
              Elsewhere
            </span>
            <div className="flex items-center gap-1">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={
                      social.href.startsWith("mailto") ? undefined : "_blank"
                    }
                    rel="noreferrer"
                    aria-label={social.label}
                    className="group grid h-9 w-9 place-items-center rounded-full border border-transparent text-white/45 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.05] hover:text-lime"
                  >
                    {Icon ? (
                      <Icon className="h-[17px] w-[17px]" />
                    ) : (
                      <span className="text-[11px] font-semibold tracking-tight">
                        {social.label === "X" ? "X" : "M"}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Portrait composition */}
        <motion.div
          style={{ y: visualY, rotate: visualRotate }}
          className="relative mx-auto w-full max-w-[390px] lg:max-w-[420px]"
        >
          <motion.div
            data-reveal
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.22 }}
            className="relative"
          >
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-b from-lime/15 via-transparent to-iris/15 blur-2xl" />
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[2.6rem] border border-dashed border-white/[0.09] animate-spin-slow [animation-duration:60s]"
            />

            <Tilt max={7}>
              <div className="relative rounded-[2rem] border border-white/[0.12] bg-gradient-to-b from-white/[0.09] to-white/[0.02] p-2.5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-[#0b0b0f]">
                  <div className="absolute inset-0 dot-grid opacity-[0.05]" />
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-[35%] h-[58%] w-[72%] -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="absolute -inset-8 rounded-full bg-lime/10 blur-3xl" />
                    <div className="absolute -inset-3 rounded-full border border-dashed border-white/[0.16] animate-spin-slow [animation-duration:80s]" />
                    <div className="relative h-full w-full overflow-hidden rounded-full border border-white/[0.14] bg-white/[0.03] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
                      <Image
                        src="/avatar.png"
                        alt={profile.name}
                        fill
                        priority
                        sizes="(max-width: 1024px) 70vw, 300px"
                        className="object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/[0.04]" />
                    </div>
                  </div>

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className="rounded-full border border-white/15 bg-black/35 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/70 backdrop-blur-md">
                      {profile.location}
                    </span>
                    <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 text-[10px] text-white/75 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                      Building
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b0b0f] via-[#0b0b0f]/90 to-transparent px-5 pb-5 pt-14">
                    <p className="font-serif text-3xl italic leading-none text-white">
                      {profile.firstName}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-white/55">
                        {profile.role} · {profile.company}
                      </p>
                      <Sparkles className="h-3.5 w-3.5 text-lime" />
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.09] pt-3">
                      <p className="font-mono text-[10px] text-white/40">
                        <span className="text-lime">$</span> currently shipping
                        at <span className="text-white/70">paypal</span>
                        <span className="animate-blink">_</span>
                      </p>
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
                        2026
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Tilt>

            {chips.map((chip) => (
              <motion.div
                key={chip.label}
                className={`absolute z-30 hidden items-center gap-2 rounded-full border border-white/[0.12] bg-[#0b0b0f]/85 px-3.5 py-2 text-[11px] text-white/75 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:flex ${chip.className}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={
                  reduce
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, -7, 0] }
                }
                transition={{
                  opacity: { duration: 0.5, delay: 0.55 + chip.delay * 0.1 },
                  scale: { duration: 0.5, delay: 0.55 + chip.delay * 0.1 },
                  y: {
                    duration: 5 + chip.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: chip.delay,
                  },
                }}
              >
                <span className="h-1 w-1 rounded-full bg-lime" />
                {chip.label}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-7 hidden lg:block">
        <div className="container-x flex items-center justify-between">
          <span className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.22em] text-white/30">
            <span className="relative h-9 w-px overflow-hidden bg-white/10">
              <motion.span
                className="absolute inset-x-0 h-1/2 bg-lime"
                animate={reduce ? undefined : { y: ["-120%", "240%"] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </span>
            Scroll to explore
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/25">
            India · 20.59° N, 78.96° E
          </span>
        </div>
      </div>
    </section>
  );
}
