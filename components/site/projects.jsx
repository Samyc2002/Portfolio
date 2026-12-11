import { ArrowUpRight, Github } from "lucide-react";
import { profile, projects, projectTags } from "@/lib/data";
import SectionHeading from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";

const spans = [
  "md:col-span-4",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
];

const hues = ["#d8ff57", "#8b7cff", "#5eead4", "#fbbf24", "#f472b6", "#60a5fa", "#fb923c", "#a3e635"];

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/[0.07] py-24 sm:py-28 lg:py-32"
    >
      <div className="container-x">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Selected work"
            title={
              <>
                Small tools,
                <span className="font-serif italic text-white/55"> sharp edges.</span>
              </>
            }
            description="Experiments and utilities I built to scratch an itch. Most of them started as a one-line idea and ended up teaching me a language, a protocol, or a better way to think."
          />
          <Reveal delay={0.1}>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.12] px-4 py-2 text-[13px] text-white/65 transition-colors hover:border-white/25 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              All repositories
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-6">
          {projects.map((project, index) => {
            const featured = index === 0;
            const hue = hues[index % hues.length];
            const tags = projectTags[project.name] || [];

            return (
              <Reveal
                key={project.name}
                delay={Math.min(index * 0.04, 0.2)}
                className={spans[index]}
              >
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className={`group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.18] hover:bg-white/[0.035] sm:p-6 ${
                    featured ? "md:min-h-[320px]" : ""
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-[0.13] blur-[60px] transition-opacity duration-500 group-hover:opacity-[0.28]"
                    style={{ background: hue }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 dot-grid opacity-[0.05] transition-opacity duration-500 group-hover:opacity-[0.09]"
                  />

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.08] bg-black/20 px-2.5 py-1 text-[10px] text-white/50 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[10px] text-white/25">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative z-10 mt-10">
                    <h3
                      className={`max-w-[28ch] text-balance font-medium tracking-[-0.03em] text-white/90 transition-colors duration-300 group-hover:text-white ${
                        featured
                          ? "text-2xl leading-[1.05] sm:text-4xl"
                          : "text-lg leading-tight"
                      }`}
                    >
                      {project.name}
                    </h3>
                    <p
                      className={`mt-2 text-[12.5px] leading-relaxed text-white/45 ${
                        featured ? "max-w-sm sm:text-[13.5px]" : ""
                      }`}
                    >
                      {project.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35 transition-colors duration-300 group-hover:text-lime"
                      >
                        View on GitHub
                      </span>
                      <span className="grid h-8 w-8 place-items-center rounded-full border border-white/[0.1] text-white/50 transition-all duration-300 group-hover:border-lime/40 group-hover:bg-lime group-hover:text-black">
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
