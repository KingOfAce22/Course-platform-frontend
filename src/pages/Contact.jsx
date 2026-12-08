
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  MessageCircle,
  Send,
  Headphones,
  Clock3,
  ShieldCheck,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });

    if (!supportEmail) {
      setStatus({
        type: "error",
        message:
          "Contact email is not configured yet. Please try again later.",
      });
      return;
    }

    const emailSubject = encodeURIComponent(
      `BizUpgrade Contact: ${formData.subject}`
    );

    const emailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    const mailtoLink = `mailto:${supportEmail}?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailtoLink;

    setStatus({
      type: "success",
      message:
        "Your email application should open with your message. Please send the email to complete your enquiry.",
    });

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="w-full overflow-hidden bg-slate-50 text-slate-900">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-emerald-950 text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-white/10 px-4 py-2 text-sm font-medium text-emerald-100">
              <MessageCircle size={17} />
              We'd love to hear from you
            </div>

            <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Let's start a
              <span className="block text-emerald-300">
                conversation.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-100 sm:text-lg">
              Have a question about a course, payment, or your
              account? Send us a message and we'll be happy to
              hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
              Contact Information
            </p>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
              How can we help?
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              Whether you need help understanding a course or
              have a question about your purchase, use the form
              to get in touch.
            </p>

            <div className="mt-9 space-y-5">
              <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Mail size={22} />
                </div>

                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900">
                    Email Support
                  </h3>

                  {supportEmail ? (
                    <a
                      href={`mailto:${supportEmail}`}
                      className="mt-1 block break-all text-sm text-emerald-700 hover:underline"
                    >
                      {supportEmail}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-slate-500">
                      Contact email will be available soon.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Headphones size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Course Assistance
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Questions about course access or learning
                    materials? Include your course details in
                    your message.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Clock3 size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Support Enquiries
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Send your enquiry with the relevant details
                    so it can be reviewed.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-2xl bg-emerald-950 p-6 text-white">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-300" />
                <h3 className="font-bold">
                  Your information matters
                </h3>
              </div>

              <p className="mt-3 text-sm leading-7 text-emerald-100">
                Please avoid including passwords, payment
                credentials, or other sensitive information
                in your message.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10"
          >
            <h2 className="text-2xl font-extrabold text-slate-950">
              Send us a message
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Fill in the details below and prepare your enquiry.
            </p>

            {status.message && (
              <div
                role={status.type === "error" ? "alert" : "status"}
                className={`mt-6 rounded-xl border p-4 text-sm leading-6 ${
                  status.type === "error"
                    ? "border-rose-200 bg-rose-50 text-rose-700"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700"
                }`}
              >
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Subject
                </label>

                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                >
                  <option value="" disabled>
                    Select a subject
                  </option>
                  <option value="Course Enquiry">
                    Course Enquiry
                  </option>
                  <option value="Payment Issue">
                    Payment Issue
                  </option>
                  <option value="Course Access">
                    Course Access
                  </option>
                  <option value="Account Assistance">
                    Account Assistance
                  </option>
                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm leading-7 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                />
                <p className="mt-2 text-right text-xs text-slate-400">
                  {formData.message.length}/3000
                </p>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 font-bold text-white shadow-lg shadow-emerald-600/15 transition hover:-translate-y-0.5 hover:bg-emerald-700 active:translate-y-0"
              >
                Prepare Message
                <Send size={18} />
              </button>

              <p className="text-center text-xs leading-6 text-slate-400">
                This form opens your default email application.
                Your message is not submitted directly to our server.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-slate-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-xl font-extrabold text-slate-950">
              Want to explore our learning resources?
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Discover courses and continue your learning journey.
            </p>
          </div>

          <Link
            to="/courses"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 font-bold text-white transition hover:bg-emerald-700"
          >
            Explore Resources
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
