"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  GraduationCap,
  Trophy,
  Users,
} from "lucide-react";
import {
  awards,
  education,
  profile,
  volunteering,
  workExperiences,
} from "@/lib/data";
import SectionHeading from "@/components/site/section-heading";
import { EASE, Reveal } from "@/components/site/reveal";

const accents = ["#d8ff57", "#8b7cff", "#5eead4", "#fbbf24", "#f472b6"];

function formatDate(value) {
  if (!value) return "Present";
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function formatRange(from, to) {
  return `${formatDate(from)} — ${to ? formatDate(to) : "Present"}`;
}

function formatDuration(from, to) {
  if (!from) return "";
  const start = new Date(from);
  const end = to ? new Date(to) : new Date();
  let months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());
  if (months < 1) months = 1;

  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (rest) parts.push(`${rest} mo`);
  return parts.join(" ");
}

export default function Experience() {
  const [active, setActive] = useState(0);
  const current = workExperiences[active];
  const accent = accents[active % accents.length];

  return (
    <section
      id="experience"
      className="border-t border-white/[0.07] py-24 sm:py-28 lg:py-32"
    >
      <div className="container-x">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title={
              <>
                Work that
                <span className="font-serif italic text-white/55"> shipped.</span>
              </>
            }
            description="From founding teams to global payments. A few highlights, and the lessons that stuck."
          />
          <Reveal delay={0.1}>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center gap-1.5 border-b border-white/20 pb-1 text-[13px] text-white/65 transition-colors hover:border-lime hover:text-lime"
            >
              Full résumé
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid min-w-0 gap-6 lg:grid-cols-[280px_1fr] lg:gap-10">
          {/* Company tabs */}
          <Reveal className="min-w-0">
            <div className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 pb-2 sm:px-0 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
              {workExperiences.map((experience, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={experience.company}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={isActive}
                    className={`relative shrink-0 rounded-xl px-4 py-3.5 text-left transition-colors duration-300 lg:w-full ${
                      isActive ? "text-white" : "text-white/50 hover:text-white/80"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="experience-active"
                        className="absolute inset-0 rounded-xl border border-white/[0.1] bg-white/[0.055]"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      />
                    ) : null}
                    <span className="relative z-10 block whitespace-nowrap text-[14px] font-medium">
                      {experience.company}
                    </span>
                    <span className="relative z-10 mt-0.5 hidden text-[11px] text-white/35 lg:block">
                      {experience.position}
                    </span>
                    <span className="relative z-10 mt-1 hidden font-mono text-[10px] text-white/25 lg:block">
                      {formatDuration(experience.from, experience.to)}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Detail panel */}
          <Reveal delay={0.08} className="min-w-0">
            <div className="relative min-h-[320px] min-w-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8 lg:min-h-[430px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full blur-[90px]"
                style={{ background: `${accent}22` }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 dot-grid opacity-[0.04]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 right-4 select-none font-serif text-[190px] italic leading-none text-white/[0.035]"
              >
                {current.company.charAt(0)}
              </span>
              <span className="absolute right-6 top-6 font-mono text-[10px] text-white/20">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(workExperiences.length).padStart(2, "0")}
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="relative z-10"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/10 font-serif text-xl italic text-black"
                      style={{ background: accent }}
                    >
                      {current.company.charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                        {current.company}
                      </p>
                      <h3 className="mt-1 text-balance text-2xl font-medium tracking-[-0.03em] text-white sm:text-[28px]">
                        {current.position}
                      </h3>
                      <p className="mt-1.5 text-[12px] text-white/40">
                        {formatRange(current.from, current.to)}
                        <span className="mx-2 text-white/20">/</span>
                        {formatDuration(current.from, current.to)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 space-y-3.5">
                    {current.details.length > 0 ? (
                      current.details.map((detail) => (
                        <div
                          key={detail}
                          className="flex gap-3 text-[13.5px] leading-relaxed text-white/65 sm:text-sm"
                        >
                          <span
                            className="mt-[7px] h-1 w-1 shrink-0 rounded-full"
                            style={{ background: accent }}
                          />
                          <p>{detail}</p>
                        </div>
                      ))
                    ) : (
                      <div className="space-y-5">
                        <div className="rounded-xl border border-dashed border-white/[0.12] p-5 text-sm leading-relaxed text-white/60">
                          Currently building payment experiences at {current.company}.
                          More details available on request.
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {["Payments at scale", "Reliability", "Cross-functional delivery", "Performance"].map(
                            (focus) => (
                              <span
                                key={focus}
                                className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-[11px] text-white/50"
                              >
                                {focus}
                              </span>
                            )
                          )}
                        </div>
                        <p className="max-w-md text-[12.5px] leading-relaxed text-white/35">
                          The full story — roles, systems, and numbers — is in the
                          résumé, or just ask.
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {/* Credentials */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          <Reveal>
            <div className="surface h-full p-6">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.05] text-lime">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Education
                </h3>
              </div>
              <p className="mt-4 text-[15px] font-medium text-white/90">
                {education[0].position}
              </p>
              <p className="mt-1 text-[12px] text-white/45">
                {education[0].company} · {formatRange(education[0].from, education[0].to)}
              </p>
              <ul className="mt-4 space-y-2">
                {education[0].details.map((detail) => (
                  <li key={detail} className="flex items-center gap-2 text-[12px] text-white/60">
                    <span className="h-1 w-1 rounded-full bg-lime/60" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="surface h-full p-6">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.05] text-lime">
                  <Trophy className="h-4 w-4" />
                </span>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Recognition
                </h3>
              </div>
              <div className="mt-4 space-y-4">
                {awards.map((award) => (
                  <div key={award.position}>
                    <p className="text-[13px] font-medium leading-snug text-white/85">
                      {award.position}
                    </p>
                    <p className="mt-0.5 text-[11px] text-white/40">
                      {award.company}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="surface h-full p-6">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.05] text-lime">
                  <Users className="h-4 w-4" />
                </span>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Leadership
                </h3>
              </div>
              <div className="mt-4 space-y-2.5">
                {volunteering.slice(0, 4).map((item) => (
                  <div key={item.position} className="flex items-baseline justify-between gap-3">
                    <p className="text-[12px] leading-snug text-white/70">
                      {item.position}
                    </p>
                    <p className="shrink-0 font-mono text-[10px] text-white/30">
                      {new Date(item.from).getFullYear()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
