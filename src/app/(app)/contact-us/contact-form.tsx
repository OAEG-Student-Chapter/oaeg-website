"use client";

import { useActionState, useEffect, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Loader2 } from "lucide-react";
import { submitContactAction } from "./actions";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(
    submitContactAction,
    null,
  );

  useEffect(() => {
    if (!state) return;

    if (state.success) {
      toast.success(state.message, {
        position: "bottom-left",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
      });
      formRef.current?.reset();
    } else {
      toast.error(state.message, {
        position: "bottom-left",
        autoClose: 6000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
      });
    }
  }, [state]);

  return (
    <>
      <div className="rounded-xl border border-surface-border bg-white p-6 sm:p-8 lg:col-span-8">
        <h2 className="font-display text-2xl font-bold text-ink">
          Send a message
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Fields marked with * are required.
        </p>

        <form ref={formRef} className="mt-6 space-y-5" action={formAction}>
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
                disabled={isPending}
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
                disabled={isPending}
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
                disabled={isPending}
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
                disabled={isPending}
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
              disabled={isPending}
            />
          </div>

          <div className="pt-1">
            <button
              className="inline-flex items-center justify-center gap-2 rounded-md bg-theme-maroon px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-maroon-deep disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
              disabled={isPending}
            >
              {isPending && (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              {isPending ? "Sending message..." : "Send message"}
            </button>
          </div>
        </form>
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
}
