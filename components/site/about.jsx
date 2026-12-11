import { MapPin, Sparkles } from "lucide-react";
import { principles, profile, skillGroups } from "@/lib/data";
import { Reveal } from "@/components/site/reveal";

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-28 lg:py-36">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left rail */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-white/20" />
                  <span className="eyebrow">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                    <span className="text-white/35">01 — </span>
                    About
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <h2 className="mt-5 text-balance text-4xl font-medium leading-[1.03] tracking-[-0.04em] sm:text-5xl">
                  Curiosity,
                  <br />
                  <span className="font-serif italic text-white/60">shipped.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                  I care about the gap between a clever idea and a product someone
                  can actually use.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="surface mt-8 divide-y divide-white/[0.07] p-1">
                  <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                      Currently
                    </span>
                    <span className="text-right text-[13px] text-white/80">
                      SWE 2 @ {profile.company}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                      Based in
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-right text-[13px] text-white/80">
                      <MapPin className="h-3.5 w-3.5 text-white/40" />
                      India · IST
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                      Focus
                    </span>
                    <span className="text-right text-[13px] text-white/80">
                      Backend · Cloud · Product
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                      Status
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-right text-[13px] text-lime">
                      <Sparkles className="h-3.5 w-3.5" />
                      Up for a good problem
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Story */}
          <div className="lg:col-span-7 lg:pl-6">
            <Reveal>
              <p className="max-w-2xl text-balance text-[22px] leading-[1.45] tracking-[-0.02em] text-white/90 sm:text-[26px]">
                Hi, I&apos;m Samriddha. I started out building websites in 2021.
                Somewhere along the way I fell for the parts you don&apos;t see —
                <span className="text-lime"> the schemas, the sockets, the milliseconds.</span>
              </p>
            </Reveal>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.8] text-muted-foreground">
              <Reveal delay={0.06}>
                <p>
                  I began as a web developer and shipped my first MERN stack
                  project in 2021. Since then I&apos;ve moved closer to the
                  backend and spend most of my day in a terminal — designing APIs,
                  untangling data models, and making slow things fast.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  I&apos;m a tinkerer by default. I build small tools to solve my
                  own problems, from a system-wide Windows search in Rust to a
                  GitHub wiki generator. Pick a problem, build the smallest thing
                  that solves it, then make it good. That loop is how I keep
                  learning.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p>
                  Today I&apos;m at PayPal, building at a scale where edge cases
                  and milliseconds matter. I like teams that care about craft,
                  measure before they rewrite, and treat the last 10% as the whole
                  point.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.16}>
              <div className="mt-10 flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                  How I work
                </span>
                <span className="h-px flex-1 bg-white/[0.08]" />
              </div>
            </Reveal>

            <div className="mt-2">
              {principles.map((principle, index) => (
                <Reveal key={principle.title} delay={0.05 * index}>
                  <div className="group grid grid-cols-[2.25rem_1fr] gap-4 border-b border-white/[0.07] py-5">
                    <span className="pt-0.5 font-mono text-[11px] text-white/25 transition-colors group-hover:text-lime">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-medium tracking-[-0.01em] text-white/90">
                        {principle.title}
                      </h3>
                      <p className="mt-1 max-w-lg text-[13px] leading-relaxed text-muted-foreground">
                        {principle.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Toolkit */}
            <Reveal delay={0.06}>
              <div className="mt-10 flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                  The toolkit
                </span>
                <span className="h-px flex-1 bg-white/[0.08]" />
              </div>
            </Reveal>

            <div className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {skillGroups.map((group, index) => (
                <Reveal key={group.label} delay={index * 0.05}>
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 text-[11px] text-white/65 transition-colors duration-300 hover:border-lime/30 hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
