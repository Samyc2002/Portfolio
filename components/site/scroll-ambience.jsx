"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const motes = [
  { left: "12%", top: "26%", size: 2, delay: "-2s", duration: "19s" },
  { left: "78%", top: "14%", size: 3, delay: "-7s", duration: "24s" },
  { left: "64%", top: "62%", size: 2, delay: "-11s", duration: "21s" },
  { left: "24%", top: "74%", size: 3, delay: "-4s", duration: "26s" },
  { left: "88%", top: "46%", size: 2, delay: "-15s", duration: "23s" },
  { left: "42%", top: "88%", size: 2, delay: "-9s", duration: "18s" },
];

export default function ScrollAmbience() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 22,
    mass: 0.4,
  });

  const irisY = useTransform(progress, [0, 0.35, 0.7, 1], ["0px", "240px", "-120px", "160px"]);
  const irisX = useTransform(progress, [0, 0.5, 1], ["0px", "90px", "-70px"]);
  const limeY = useTransform(progress, [0, 0.3, 0.65, 1], ["0px", "-220px", "180px", "-80px"]);
  const limeX = useTransform(progress, [0, 0.5, 1], ["0px", "-100px", "60px"]);
  const violetY = useTransform(progress, [0, 0.45, 1], ["0px", "-160px", "220px"]);
  const gridY = useTransform(progress, [0, 1], ["0px", "-240px"]);
  const bandY = useTransform(progress, [0, 1], ["-35vh", "105vh"]);
  const bandOpacity = useTransform(progress, [0, 0.2, 0.8, 1], [0, 0.9, 0.9, 0]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(139,124,255,0.06),transparent_60%),radial-gradient(ellipse_60%_50%_at_90%_110%,rgba(216,255,87,0.04),transparent_60%)]" />

      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_45%,black,transparent_80%)]">
        <motion.div
          style={reduce ? undefined : { y: gridY }}
          className="absolute inset-x-0 -bottom-40 -top-40 grid-lines opacity-[0.45]"
        />
      </div>

      <motion.div
        style={reduce ? undefined : { y: irisY, x: irisX }}
        className="absolute left-[-12%] top-[6%] h-[46vw] w-[46vw] min-h-[320px] min-w-[320px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(139,124,255,0.22),transparent_62%)] animate-aurora-one" />
      </motion.div>
      <motion.div
        style={reduce ? undefined : { y: limeY, x: limeX }}
        className="absolute right-[-10%] top-[34%] h-[40vw] w-[40vw] min-h-[280px] min-w-[280px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(216,255,87,0.16),transparent_62%)] animate-aurora-two" />
      </motion.div>
      <motion.div
        style={reduce ? undefined : { y: violetY }}
        className="absolute left-[16%] bottom-[-14%] h-[38vw] w-[38vw] min-h-[260px] min-w-[260px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(91,77,255,0.2),transparent_62%)] animate-aurora-one [animation-delay:-9s]" />
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: bandY, opacity: bandOpacity }}
        className="absolute inset-x-[-20%] top-0 h-[42vh] bg-[radial-gradient(ellipse_55%_50%_at_50%_50%,rgba(216,255,87,0.05),transparent_72%)]"
      />

      {!reduce &&
        motes.map((mote, index) => (
          <span
            key={index}
            className="absolute rounded-full bg-lime/60 shadow-[0_0_12px_rgba(216,255,87,0.65)] animate-drift"
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#060608] to-transparent" />
    </div>
  );
}
