"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { profile } from "@/lib/data";
import { Reveal } from "@/components/site/reveal";
import Magnetic from "@/components/site/magnetic";

const socials = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "X", href: profile.x, icon: null },
  { label: "Instagram", href: profile.instagram, icon: Instagram },
  { label: "Medium", href: profile.medium, icon: null },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: profile.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied", { description: profile.email });
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Couldn't copy — use the mail link instead.");
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.07] py-24 sm:py-32 lg:py-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-lines [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent_75%)]" />
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.07] blur-[140px]" />
        <div className="absolute left-[20%] bottom-0 h-[320px] w-[320px] rounded-full bg-iris/15 blur-[120px]" />
      </div>

      <div className="container-x flex flex-col items-center text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-[11px] text-white/65 backdrop-blur">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
            </span>
            Open to conversations
          </span>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 className="mt-7 max-w-4xl text-balance text-[clamp(2.6rem,7vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.05em]">
            Let&apos;s make something
            <br />
            <span className="font-serif italic text-lime">people remember.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-7 max-w-xl text-balance text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            I&apos;m always up for a conversation about full-stack roles, tricky
            backend problems, or a product that deserves better craft. Email is
            the fastest way to reach me.
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-9 flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Magnetic strength={0.16}>
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-[14px] font-semibold text-black transition-shadow duration-300 hover:shadow-[0_16px_50px_-16px_rgba(216,255,87,0.6)]"
                >
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-4 py-3.5 text-[13px] text-white/70 transition-colors hover:border-white/25 hover:text-white"
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-lime" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>

              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-3.5 text-[13px] text-white/70 transition-colors hover:border-white/25 hover:text-white"
              >
                <Download className="h-4 w-4" />
                Résumé
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-[12px] text-white/40">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
            <span className="hidden h-3 w-px bg-white/10 sm:block" />
            <span className="inline-flex items-center gap-1.5 font-mono">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              {time ? `${time} IST` : "IST"}
            </span>
            <span className="hidden h-3 w-px bg-white/10 sm:block" />
            <span>Usually replies within a day</span>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex items-center gap-1">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="grid h-10 w-10 place-items-center rounded-full border border-transparent text-white/40 transition-colors hover:border-white/10 hover:bg-white/[0.04] hover:text-lime"
                >
                  {Icon ? (
                    <Icon className="h-[18px] w-[18px]" />
                  ) : (
                    <span className="text-[11px] font-semibold">
                      {social.label === "X" ? "X" : "M"}
                    </span>
                  )}
                </motion.a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
