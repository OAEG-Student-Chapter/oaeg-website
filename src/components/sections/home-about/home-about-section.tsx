import { SecondaryTitle } from "@/components/ui/titles";
import React from "react";
import Image from "next/image";
import { organization } from "@/lib/constants";
import { FaCheck } from "react-icons/fa6";
import { TestimonialsSection } from "./testimonials-section";
import { RegisterButton } from "@/components/app-header/app-navbar";

export default function HomeAboutSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: About & CTA */}
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-center gap-4">
              <Image
                className="h-16 w-16 shrink-0 object-contain"
                src="/images/logo_oaeg.png"
                alt={`${organization.shortName} Logo`}
                width={64}
                height={64}
              />
              <SecondaryTitle title="Who we are" />
            </div>

            <p className="max-w-[65ch] text-base leading-relaxed text-ink-muted sm:text-lg">
              {organization.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-surface-border pt-6">
              <p className="text-sm font-medium text-ink">
                Ananda College alumnus or engineering undergraduate?
              </p>
              <RegisterButton cta="Join the guild" />
            </div>
          </div>

          {/* Right: Mission */}
          <div className="rounded-xl border border-surface-border bg-surface-stone p-6 sm:p-8 lg:col-span-6">
            <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
              Our mission
            </h3>
            <ul className="mt-5 space-y-3.5">
              {organization.mission.map((mission, index) => (
                <li
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted sm:text-base"
                  key={index}
                >
                  <FaCheck
                    className="mt-1 h-4 w-4 shrink-0 text-theme-maroon"
                    aria-hidden="true"
                  />
                  <span>{mission}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-16 pt-16" id="testimonials">
          <div className="mb-8">
            <SecondaryTitle title="Reflections from our members" />
          </div>
          <TestimonialsSection />
        </div>
      </div>
    </section>
  );
}
