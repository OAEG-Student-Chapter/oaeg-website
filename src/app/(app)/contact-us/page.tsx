"use client";
import React, { useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaEnvelope } from "react-icons/fa6";
import { Loader2 } from "lucide-react";
import { submitContactAction } from "./actions";

export default function Page() {
  return (
    <div className="relative h-full min-h-screen bg-[url('/images/exco2023.webp')] bg-cover bg-center bg-no-repeat py-16 pt-[var(--navbar-height)]">
      <ContactForm />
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
        "An unexpected error occurred. Please try again or contact us directly.",
        {
          position: "bottom-left",
          autoClose: 6000,
          theme: "light",
        }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="mx-[10%] mt-16 flex flex-col justify-center rounded-[5px] bg-[rgba(0,0,0,0.8)] p-[5%] text-white">
        <div className="flex justify-start">
          <span className="mb-3 border-l-[3px] border-primary bg-[rgba(0,0,0,0.5)] px-2 py-1">
            Get in touch with us
          </span>
        </div>
        <h4 className="mb-2 text-xl font-bold">Joint Secretaries</h4>
        <div className="mb-4 flex flex-col sm:flex-row">
          {contactPersons.map((contactPerson, index) => (
            <div
              key={index}
              className="mb-2 pr-5 sm:mr-5 sm:border-r-2 sm:border-r-white"
            >
              <span className="text-base">{contactPerson.name}</span> <br />
              <a
                href={`mailto:${contactPerson.email}`}
                className="flex items-center hover:text-primary transition-colors"
              >
                <FaEnvelope className="mr-2" /> {contactPerson.email}
              </a>
            </div>
          ))}
        </div>
        <p className="my-4">
          Or just fill the form below to send us a message and we will get back
          to you as soon as possible.
        </p>
        <form ref={formRef} className="w-full" onSubmit={handleSubmit}>
          <div className="mb-4 grid w-full grid-cols-1 gap-4 md:grid-cols-2">
            <div className="w-full">
              <input
                className="w-full border border-white bg-transparent px-4 py-3 text-white placeholder:text-neutral-300 focus:border-primary focus:outline-none"
                type="text"
                placeholder="Name*"
                id="name"
                name="name"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="w-full">
              <input
                className="w-full border border-white bg-transparent px-4 py-3 text-white placeholder:text-neutral-300 focus:border-primary focus:outline-none"
                type="email"
                placeholder="Email*"
                id="email"
                name="email"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="w-full">
              <input
                className="w-full border border-white bg-transparent px-4 py-3 text-white placeholder:text-neutral-300 focus:border-primary focus:outline-none"
                type="tel"
                id="phone"
                placeholder="Phone*"
                name="phone"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="w-full">
              <select
                className="w-full appearance-none border border-white bg-transparent px-4 py-3 text-white focus:border-primary focus:outline-none"
                id="membership"
                name="membership"
                defaultValue=""
                disabled={isSubmitting}
              >
                <option value="" className="bg-neutral-800 text-white">
                  Membership Status (Optional)
                </option>
                <option
                  value="Corporate Member"
                  className="bg-neutral-800 text-white"
                >
                  Corporate Member
                </option>
                <option
                  value="Student Member"
                  className="bg-neutral-800 text-white"
                >
                  Student Member
                </option>
                <option
                  value="Non-Member"
                  className="bg-neutral-800 text-white"
                >
                  Non-Member
                </option>
              </select>
            </div>
          </div>

          <div className="w-full">
            <textarea
              className="h-40 w-full resize-none border border-white bg-transparent px-4 py-3 text-white placeholder:text-neutral-300 focus:border-primary focus:outline-none"
              id="message"
              placeholder="Message/Inquiry*"
              name="message"
              required
              disabled={isSubmitting}
            />
          </div>
          <div className="flex justify-center">
            <button
              className="mt-4 inline-flex items-center justify-center gap-2 border-none bg-gradient-to-r from-[#ffb629] via-[#ffda56] to-[#ffd7a6] px-6 py-3 text-base font-semibold text-black transition-all duration-300 ease-in-out hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting && <Loader2 className="h-5 w-5 animate-spin" />}
              {isSubmitting ? "Sending Message..." : "Submit Message"}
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
};
