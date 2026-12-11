import { Reveal } from "@/components/site/reveal";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className = "",
  align = "left",
}) {
  return (
    <div className={`flex flex-col ${className}`}>
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-white/20" />
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            {index ? <span className="text-white/35">{index} / </span> : null}
            {eyebrow}
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.06}>
        <h2
          className={`mt-5 max-w-3xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl ${
            align === "center" ? "mx-auto text-center" : ""
          }`}
        >
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.12}>
          <p
            className={`mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base ${
              align === "center" ? "mx-auto text-center" : ""
            }`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
