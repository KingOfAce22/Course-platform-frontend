
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Target,
  Lightbulb,
  ShieldCheck,
  Users,
  Sparkles,
} from "lucide-react";

const values = [
  {
    icon: BookOpen,
    title: "Practical Learning",
    description:
      "We believe learning should be clear, useful, and focused on helping people build knowledge they can apply.",
  },
  {
    icon: Target,
    title: "Growth Focused",
    description:
      "Our goal is to make learning resources accessible to people who want to improve their skills and keep progressing.",
  },
  {
    icon: Lightbulb,
    title: "Learn at Your Pace",
    description:
      "Explore digital learning materials at a pace that fits your schedule and personal learning goals.",
  },
  {
    icon: ShieldCheck,
    title: "Simple Experience",
    description:
      "From exploring courses to accessing purchased materials, we aim to keep the learning experience straightforward.",
  },
];

export default function AboutUs() {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-900">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-emerald-950 text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-white/10 px-4 py-2 text-sm font-medium text-emerald-100">
              <GraduationCap size={17} />
              About BizUpgrade
            </div>

            <h1 className="mt-7 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Learn something new.
              <span className="block text-emerald-300">
                Move forward.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-100 sm:text-lg">
              BizUpgrade is a digital learning platform built to make
              knowledge more accessible. Explore learning resources,
              develop your skills, and take the next step in your
              personal and professional growth.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-emerald-950 transition hover:bg-emerald-50"
              >
                Explore Resources
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
            Who We Are
          </p>

          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">
            Knowledge that helps you grow.
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            At BizUpgrade, we believe continuous learning plays an
            important role in personal and professional development.
            That's why we're building a platform where people can
            discover and access digital learning resources in one place.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Whether you're exploring a new subject or strengthening
            what you already know, our aim is to provide a simple way
            to find learning material that supports your journey.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="rounded-3xl bg-gradient-to-br from-emerald-100 via-teal-50 to-sky-100 p-8 sm:p-12">
            <div className="mx-auto flex aspect-square max-w-sm items-center justify-center rounded-3xl border border-white/80 bg-white/70 shadow-xl backdrop-blur">
              <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-emerald-950 shadow-lg sm:h-40 sm:w-40">
                <GraduationCap className="h-20 w-20 text-white sm:h-24 sm:w-24" />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-lg sm:left-10 sm:right-10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Sparkles size={22} />
              </div>
              <div>
                <p className="font-bold text-slate-900">
                  Your learning journey
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Explore. Learn. Grow.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Mission */}
      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <div className="rounded-3xl bg-emerald-950 p-8 text-white sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
              <Target size={25} />
            </div>

            <h2 className="mt-7 text-2xl font-extrabold">
              Our Mission
            </h2>

            <p className="mt-4 leading-8 text-emerald-100">
              To make digital learning resources easier to discover
              and access, helping individuals take meaningful steps
              toward their learning and development goals.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Lightbulb size={25} />
            </div>

            <h2 className="mt-7 text-2xl font-extrabold">
              Our Vision
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              To build a learning platform where people can keep
              exploring new ideas, strengthening their knowledge,
              and moving forward with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
            What Matters to Us
          </p>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            The values behind BizUpgrade.
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            The principles that guide how we think about learning
            and the experience we want to provide.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon size={23} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-emerald-950 to-emerald-900 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <Users className="mx-auto h-11 w-11 text-emerald-300" />

          <h2 className="mt-6 text-3xl font-black tracking-tight sm:text-4xl">
            Make learning part of your journey.
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-emerald-100">
            Discover learning resources and take your next step
            with BizUpgrade.
          </p>

          <Link
            to="/courses"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-emerald-950 transition hover:bg-emerald-50"
          >
            Explore Resources
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
