import { stats } from "@/lib/data";
import Counter from "@/components/site/counter";
import { Reveal } from "@/components/site/reveal";

export default function Stats() {
  return (
    <section aria-label="Career highlights" className="border-b border-white/[0.07]">
      <div className="container-x grid grid-cols-2 gap-y-10 py-12 sm:py-14 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 0.07}
            className={`relative px-1 sm:px-6 lg:px-8 ${
              index !== 0 ? "lg:border-l lg:border-white/[0.08]" : ""
            }`}
          >
            <div className="text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-2 max-w-[150px] text-[12px] leading-snug text-muted-foreground sm:text-[13px]">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
