const items = [
  "Full-stack engineering",
  "Cloud security",
  "Real-time systems",
  "Developer tooling",
  "Performance",
  "Product thinking",
];

export default function Marquee() {
  return (
    <div className="relative border-y border-white/[0.07] bg-white/[0.015] py-5">
      <div className="mask-fade-x overflow-hidden">
        <div className="marquee-track flex w-max animate-marquee items-center gap-10">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-10"
            >
              {items.map((item) => (
                <span key={item} className="flex items-center gap-10">
                  <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.26em] text-white/45">
                    {item}
                  </span>
                  <span className="text-[13px] text-lime">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
