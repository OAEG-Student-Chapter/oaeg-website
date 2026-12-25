"use client";
import React, { useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaEnvelope } from "react-icons/fa6";
import { Loader2 } from "lucide-react";
import { submitContactAction } from "./actions";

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

        <ContactForm />
      </div>
    </div>
  );
}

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

const ContactForm = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || !formRef.current) return;

    setIsSubmitting(true);
    try {
      const formData = new FormData(formRef.current);
      const result = await submitContactAction(formData);

      if (result.success) {
        toast.success(result.message, {
          position: "bottom-left",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "light",
        });
        formRef.current.reset();
      } else {
        toast.error(result.message, {
          position: "bottom-left",
          autoClose: 6000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "light",
        });
      }
    } catch (err) {
      console.error("Form submission failed:", err);
      toast.error(
        "We could not send your message. Try again or email one of our joint secretaries directly.",
        {
          position: "bottom-left",
          autoClose: 6000,
          theme: "light",
        },
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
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
            {contactPersons.map((contactPerson, index) => (
              <div
                key={index}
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
        <div className="rounded-xl border border-surface-border bg-white p-6 sm:p-8 lg:col-span-8">
          <h2 className="font-display text-2xl font-bold text-ink">
            Send a message
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Fields marked with * are required.
          </p>

          <form
            ref={formRef}
            className="mt-6 space-y-5"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  Full name *
                </label>
                <input
                  className="w-full rounded-md border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-theme-maroon focus:outline-none focus:ring-2 focus:ring-theme-maroon/20 disabled:opacity-60"
                  type="text"
                  placeholder="Eng. Kasun Perera"
                  id="name"
                  name="name"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  Email address *
                </label>
                <input
                  className="w-full rounded-md border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-theme-maroon focus:outline-none focus:ring-2 focus:ring-theme-maroon/20 disabled:opacity-60"
                  type="email"
                  placeholder="name@example.com"
                  id="email"
                  name="email"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  Phone number *
                </label>
                <input
                  className="w-full rounded-md border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-theme-maroon focus:outline-none focus:ring-2 focus:ring-theme-maroon/20 disabled:opacity-60"
                  type="tel"
                  id="phone"
                  placeholder="+94 77 123 4567"
                  name="phone"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label
                  htmlFor="membership"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  Membership status
                </label>
                <select
                  className="w-full rounded-md border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-theme-maroon focus:outline-none focus:ring-2 focus:ring-theme-maroon/20 disabled:opacity-60"
                  id="membership"
                  name="membership"
                  defaultValue=""
                  disabled={isSubmitting}
                >
                  <option value="">Optional — select status</option>
                  <option value="Corporate Member">Corporate Member</option>
                  <option value="Student Member">Student Member</option>
                  <option value="Non-Member">Non-Member</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                Message *
              </label>
              <textarea
                className="h-36 w-full resize-y rounded-md border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-theme-maroon focus:outline-none focus:ring-2 focus:ring-theme-maroon/20 disabled:opacity-60"
                id="message"
                placeholder="How can we help?"
                name="message"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="pt-1">
              <button
                className="inline-flex items-center justify-center gap-2 rounded-md bg-theme-maroon px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-maroon-deep disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting && (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                )}
                {isSubmitting ? "Sending message..." : "Send message"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <ToastContainer
        position="bottom-left"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};
