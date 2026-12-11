"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, PenLine } from "lucide-react";
import { profile } from "@/lib/data";
import SectionHeading from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";

const FEED = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
  `https://medium.com/feed/@${profile.mediumUsername}`
)}`;

function toPlainText(html) {
  if (!html) return "";
  const text = new DOMParser().parseFromString(html, "text/html").body.textContent || "";
  return text
    .replace(/Continue reading on[\s\S]*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function excerpt(html, limit = 170) {
  const text = toPlainText(html);
  return text.length > limit ? `${text.slice(0, limit).trimEnd()}…` : text;
}

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function Writing() {
  const [articles, setArticles] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch(FEED);
        if (!response.ok) throw new Error(`Feed responded ${response.status}`);
        const data = await response.json();
        if (data.status !== "ok" || !Array.isArray(data.items) || !data.items.length) {
          throw new Error("Feed unavailable");
        }

        const posts = data.items.slice(0, 3).map((item) => ({
          title: item.title,
          excerpt: excerpt(item.description),
          link: item.link,
          date: formatDate(item.pubDate),
          categories: (item.categories || []).slice(0, 2),
        }));

        if (!cancelled) {
          setArticles(posts);
          setStatus("ready");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="writing"
      className="border-t border-white/[0.07] py-24 sm:py-28 lg:py-32"
    >
      <div className="container-x">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="04"
            eyebrow="Writing"
            title={
              <>
                Notes from
                <span className="font-serif italic text-white/55"> the build.</span>
              </>
            }
            description="I write about the things I break, fix, and learn along the way — mostly backend, tooling, and the occasional rabbit hole."
          />
          <Reveal delay={0.1}>
            <a
              href={profile.medium}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.12] px-4 py-2 text-[13px] text-white/65 transition-colors hover:border-white/25 hover:text-white"
            >
              <PenLine className="h-3.5 w-3.5" />
              Read on Medium
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14">
          {status === "loading" ? (
            <div className="grid gap-4 md:grid-cols-3">
              {[0, 1, 2].map((index) => (
                <div
                  key={index}
                  className="surface h-[260px] animate-pulse p-6"
                  aria-hidden="true"
                >
                  <div className="h-3 w-24 rounded-full bg-white/[0.06]" />
                  <div className="mt-8 h-5 w-4/5 rounded bg-white/[0.06]" />
                  <div className="mt-3 h-5 w-3/5 rounded bg-white/[0.06]" />
                  <div className="mt-6 h-3 w-full rounded bg-white/[0.04]" />
                  <div className="mt-2 h-3 w-5/6 rounded bg-white/[0.04]" />
                </div>
              ))}
            </div>
          ) : status === "error" ? (
            <Reveal>
              <a
                href={profile.medium}
                target="_blank"
                rel="noreferrer"
                className="group relative flex flex-col justify-between gap-10 overflow-hidden rounded-2xl border border-white/[0.1] bg-white/[0.025] p-8 transition-colors duration-500 hover:border-white/20 sm:flex-row sm:items-end sm:p-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-iris/20 blur-[90px]"
                />
                <div className="relative">
                  <span className="eyebrow">
                    <BookOpen className="h-3.5 w-3.5 text-lime" />
                    On Medium
                  </span>
                  <h3 className="mt-4 max-w-xl text-balance text-2xl font-medium tracking-[-0.03em] text-white/90 sm:text-3xl">
                    Technical writing lives on my Medium profile.
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                    Lessons from building real products — performance, APIs,
                    debugging, and the occasional deep dive. The feed is taking a
                    nap; the articles are still there.
                  </p>
                </div>
                <span className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-[13px] font-semibold text-black">
                  Open Medium
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </Reveal>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {articles.map((article, index) => (
                <Reveal key={article.link} delay={index * 0.06}>
                  <a
                    href={article.link}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.18] hover:bg-white/[0.035]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-iris/15 blur-[60px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <div className="relative">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
                          {article.date || "Essay"}
                        </span>
                        <span className="rounded-full border border-white/[0.08] px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] text-white/35">
                          Medium
                        </span>
                      </div>
                      <h3 className="mt-5 text-balance text-[20px] font-medium leading-tight tracking-[-0.025em] text-white/90 transition-colors group-hover:text-white">
                        {article.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-[12.5px] leading-relaxed text-white/45">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="relative mt-6 flex items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {article.categories.map((category) => (
                          <span
                            key={category}
                            className="rounded-full bg-white/[0.04] px-2 py-0.5 text-[10px] text-white/40"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/[0.1] text-white/50 transition-all duration-300 group-hover:border-lime/40 group-hover:bg-lime group-hover:text-black">
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
