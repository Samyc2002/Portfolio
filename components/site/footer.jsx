import { ArrowUp, Github, Instagram, Linkedin, Mail, X } from "lucide-react";
import { profile } from "@/lib/data";

const socials = [
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "X", href: profile.x, Icon: X },
  { label: "Instagram", href: profile.instagram, Icon: Instagram },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07]">
      <div className="container-x">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-[13px] font-semibold">
                S
              </span>
              <span className="text-[15px] font-medium tracking-tight">
                samy<span className="text-lime">.</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {profile.tagline} Based in {profile.location}, working wherever the
              problem is.
            </p>
            <div className="mt-5 flex items-center gap-1">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-8 w-8 place-items-center rounded-full text-white/35 transition-colors hover:bg-white/[0.05] hover:text-lime"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
              Explore
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              {[
                { label: "About", href: "#about" },
                { label: "Experience", href: "#experience" },
                { label: "Projects", href: "#projects" },
                { label: "Writing", href: "#writing" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="w-fit text-[13px] text-white/55 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
              Elsewhere
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="w-fit text-[13px] text-white/55 transition-colors hover:text-white"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-fit text-[13px] text-white/55 transition-colors hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={profile.medium}
                target="_blank"
                rel="noreferrer"
                className="w-fit text-[13px] text-white/55 transition-colors hover:text-white"
              >
                Medium
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="w-fit text-[13px] text-white/55 transition-colors hover:text-white"
              >
                Résumé
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/[0.07] py-6 text-[11px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="font-mono">
            Built with Next.js, Tailwind &amp; Framer Motion
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-4 pb-2 text-center"
      >
        <span className="block bg-gradient-to-b from-white/[0.055] to-transparent bg-clip-text font-serif text-[22vw] italic leading-[0.72] text-transparent">
          samy
        </span>
      </div>
    </footer>
  );
}
