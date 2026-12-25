import type { Metadata } from "next";
import { FaEnvelope } from "react-icons/fa6";
import { organization } from "@/lib/constants";
import ContactForm from "./contact-form";

export const runtime = "edge";

export const metadata: Metadata = {
  title: `Contact Us | ${organization.shortName}`,
  description: `Reach out to the joint secretaries of ${organization.name} or send us a message.`,
};

const contactPersons = [
  {
    name: "Eng. Gayan Prabuddha",
    email: "gayann@gmail.com",
  },
  {
    name: "Eng. Malitha Chathuranga Peiris",
    email: "malitha.peiris@gmail.com",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-surface-stone pb-24 pt-[calc(var(--navbar-height)+2.5rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Contact us
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Reach out to our joint secretaries directly or send a message using
            the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contacts */}
          <aside className="rounded-xl bg-theme-maroon p-6 text-white sm:p-8 lg:col-span-4">
            <h2 className="font-display text-2xl font-bold text-white">
              Joint secretaries
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              For membership inquiries, project partnerships, or guild
              correspondence, email either secretary directly.
            </p>

            <div className="mt-8 space-y-6">
              {contactPersons.map((contactPerson) => (
                <div
                  key={contactPerson.email}
                  className="border-t border-white/15 pt-5 first:border-t-0 first:pt-0"
                >
                  <p className="font-display text-base font-semibold text-white">
                    {contactPerson.name}
                  </p>
                  <a
                    href={`mailto:${contactPerson.email}`}
                    className="mt-1.5 inline-flex items-center gap-2 text-sm text-theme-yellow no-underline transition-opacity hover:opacity-85"
                  >
                    <FaEnvelope
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{contactPerson.email}</span>
                  </a>
                </div>
              ))}
            </div>
          </aside>

          {/* Message Form */}
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
