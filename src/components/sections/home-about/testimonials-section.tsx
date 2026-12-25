"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { data } from "./testimonials";
import type { TestimonialCardProps } from "./testimonials";

function parseParagraphs(quote: string): string[] {
  return quote
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

function parseTitleLines(title: string): string[] {
  return title
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function getRosterSubtitle(item: TestimonialCardProps): string {
  if (item.position) {
    return item.position;
  }
  return parseTitleLines(item.title).join(", ");
}

export const TestimonialsSection = () => {
  const testimonials: TestimonialCardProps[] = data;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  if (testimonials.length === 0) {
    return null;
  }

  const active = testimonials[activeIndex];
  const paragraphs = parseParagraphs(active.quote);
  const titleLines = parseTitleLines(active.title);

  const selectIndex = (nextIndex: number) => {
    const wrapped = (nextIndex + testimonials.length) % testimonials.length;
    setActiveIndex(wrapped);
    setIsExpanded(false);
  };

  const paragraphClass =
    "text-justify text-sm leading-relaxed text-ink-muted sm:text-base";

  return (
    <div className="overflow-hidden rounded-xl border border-surface-border bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Leadership roster rail — text-only on desktop, compact pills on mobile */}
        <div
          role="tablist"
          aria-label="Member reflections"
          className="flex gap-2 overflow-x-auto border-b border-surface-border bg-surface-stone p-3 text-ink lg:col-span-4 lg:flex-col lg:gap-0 lg:divide-y lg:divide-surface-border lg:overflow-visible lg:border-b-0 lg:border-r lg:p-0"
        >
          {testimonials.map((item, index) => {
            const isActive = index === activeIndex;
            const subtitle = getRosterSubtitle(item);

            return (
              <button
                key={item.name}
                type="button"
                role="tab"
                id={`testimonial-tab-${index}`}
                aria-selected={isActive}
                aria-controls="testimonial-panel"
                onClick={() => selectIndex(index)}
                className={`group flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-theme-maroon lg:w-full lg:flex-col lg:items-start lg:gap-1 lg:rounded-none lg:px-6 lg:py-5 ${
                  isActive
                    ? "bg-white ring-1 ring-theme-maroon/30 lg:border-l-[3px] lg:border-theme-maroon lg:ring-0"
                    : "hover:bg-white/60 lg:border-l-[3px] lg:border-transparent"
                }`}
              >
                <div
                  className={`relative h-8 w-8 shrink-0 overflow-hidden rounded-full lg:hidden ${
                    isActive
                      ? "ring-2 ring-theme-maroon"
                      : "ring-1 ring-surface-border"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="32px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 lg:w-full">
                  <p
                    className={`truncate font-display text-sm font-semibold lg:text-base ${
                      isActive ? "text-theme-maroon" : "text-ink"
                    }`}
                  >
                    {item.name}
                  </p>
                  <p
                    className={`mt-0.5 hidden truncate text-xs lg:block ${
                      isActive ? "text-ink" : "text-ink-muted"
                    }`}
                  >
                    {subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Editorial reading folio */}
        <article
          id="testimonial-panel"
          role="tabpanel"
          aria-labelledby={`testimonial-tab-${activeIndex}`}
          className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 lg:p-10"
        >
          <div className="flow-root">
            {/* Floated 3:4 portrait on md+ so expanded text wraps seamlessly around and underneath */}
            <div className="relative mb-5 aspect-[3/4] w-40 overflow-hidden rounded-lg ring-1 ring-surface-border sm:w-44 md:float-right md:mb-4 md:ml-8 md:w-52 lg:w-56">
              <Image
                src={active.image}
                alt={active.name}
                fill
                sizes="(min-width: 1024px) 224px, (min-width: 768px) 208px, 176px"
                className="object-cover object-top"
              />
            </div>

            <header className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  {active.name}
                </h3>
                {active.position && (
                  <span className="inline-flex items-center rounded-md border border-surface-border bg-surface-stone px-2.5 py-0.5 text-xs font-semibold text-theme-maroon">
                    {active.position}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm leading-snug text-ink-muted">
                {titleLines.join(" · ")}
              </p>
            </header>

            {isExpanded ? (
              <blockquote className="mt-6 space-y-4">
                {paragraphs.map((paragraph) => (
                  <p
                    key={`${active.name}-${paragraph}`}
                    className={paragraphClass}
                  >
                    {paragraph}
                  </p>
                ))}
              </blockquote>
            ) : (
              <div className="relative mt-6 h-36 overflow-hidden sm:h-40">
                <blockquote className="space-y-4">
                  {paragraphs.map((paragraph) => (
                    <p
                      key={`${active.name}-${paragraph}`}
                      className={paragraphClass}
                    >
                      {paragraph}
                    </p>
                  ))}
                </blockquote>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/80 to-transparent"
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-theme-maroon transition-colors hover:text-maroon-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-maroon focus-visible:ring-offset-2"
            >
              <span>{isExpanded ? "Show less" : "Read full message"}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
                  isExpanded ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Sequential navigation footer */}
          <footer className="mt-6 flex items-center justify-between">
            <span className="text-xs font-medium tabular-nums text-ink-muted">
              {activeIndex + 1} of {testimonials.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectIndex(activeIndex - 1)}
                aria-label="Previous member"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-surface-border bg-surface-stone text-ink transition-colors hover:border-theme-maroon hover:bg-theme-maroon hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-maroon focus-visible:ring-offset-2"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => selectIndex(activeIndex + 1)}
                aria-label="Next member"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-surface-border bg-surface-stone text-ink transition-colors hover:border-theme-maroon hover:bg-theme-maroon hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-maroon focus-visible:ring-offset-2"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
};
