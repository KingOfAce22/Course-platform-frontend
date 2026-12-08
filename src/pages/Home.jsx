
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   BookOpen,
//   CheckCircle2,
//   Code2,
//   GraduationCap,
//   Play,
//   Sparkles,
//   Zap,
// } from "lucide-react";

// const benefits = [
//   "Learn at your own pace",
//   "Practical, focused content",
//   "Access your purchased courses",
// ];

// const topics = [
//   {
//     icon: Code2,
//     title: "Development",
//     detail: "Build real-world skills",
//     color: "bg-emerald-100 text-emerald-700",
//   },
//   {
//     icon: Zap,
//     title: "Career skills",
//     detail: "Learn with purpose",
//     color: "bg-amber-100 text-amber-700",
//   },
//   {
//     icon: BookOpen,
//     title: "Expert courses",
//     detail: "Go deeper, faster",
//     color: "bg-violet-100 text-violet-700",
//   },
// ];

// export default function Home() {
//   return (
//     <main className="overflow-hidden">
//       <section className="relative">
//         <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />
//         <div className="pointer-events-none absolute -left-32 top-60 h-72 w-72 rounded-full bg-teal-100/70 blur-3xl" />

//         <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-28">
//           <motion.div
//             initial={{ opacity: 0, y: 22 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.65 }}
//           >
//             <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.13em] text-emerald-800 shadow-sm sm:text-sm">
//               <Sparkles size={15} />
//               Your next chapter starts here
//             </div>

//             <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-brand-950 sm:text-5xl lg:text-6xl xl:text-7xl">
//               Skills that move you{" "}
//               <span className="relative inline-block text-emerald-600">
//                 forward.
//                 <span className="absolute -bottom-1 left-0 -z-10 h-3 w-full rounded-full bg-emerald-200/70" />
//               </span>
//             </h1>

//             <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
//               Learn practical skills, explore focused courses,
//               and build the confidence to take your next step.
//               Your learning journey starts with one course.
//             </p>

//             <div className="mt-8 flex flex-col gap-3 sm:flex-row">
//               <Link
//                 to="/courses"
//                 className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-950 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-950/10 transition hover:-translate-y-0.5 hover:bg-emerald-800"
//               >
//                 Explore courses
//                 <ArrowRight
//                   size={18}
//                   className="transition-transform group-hover:translate-x-1"
//                 />
//               </Link>

//               <Link
//                 to="/register"
//                 className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-emerald-300 hover:bg-emerald-50"
//               >
//                 Create free account
//                 <ArrowUpRight size={17} />
//               </Link>
//             </div>

//             <div className="mt-8 flex flex-col gap-3">
//               {benefits.map((benefit, index) => (
//                 <motion.div
//                   key={benefit}
//                   initial={{ opacity: 0, x: -12 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.25 + index * 0.12 }}
//                   className="flex items-center gap-2.5 text-sm text-slate-600"
//                 >
//                   <CheckCircle2
//                     size={17}
//                     className="shrink-0 text-emerald-600"
//                   />
//                   {benefit}
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.96, y: 18 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             transition={{ duration: 0.75, delay: 0.15 }}
//             className="relative mx-auto w-full max-w-xl"
//           >
//             <motion.div
//               animate={{ y: [0, -9, 0] }}
//               transition={{
//                 duration: 5,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//               className="relative rounded-[28px] border border-white bg-white p-4 shadow-2xl shadow-emerald-950/10 sm:p-6"
//             >
//               <div className="rounded-[22px] bg-brand-950 p-5 text-white sm:p-7">
//                 <div className="flex items-start justify-between gap-4">
//                   <div>
//                     <div className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
//                       Learning dashboard
//                     </div>
//                     <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
//                       Make progress
//                       <br />
//                       every day.
//                     </h2>
//                   </div>

//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10">
//                     <GraduationCap size={26} />
//                   </div>
//                 </div>

//                 <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
//                   <div className="flex items-center justify-between gap-3">
//                     <div className="flex items-center gap-3">
//                       <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400 text-brand-950">
//                         <Code2 size={23} />
//                       </div>
//                       <div>
//                         <div className="font-semibold">
//                           Java & Spring Boot
//                         </div>
//                         <div className="mt-1 text-xs text-slate-300">
//                           Build your next project
//                         </div>
//                       </div>
//                     </div>
//                     <Play size={19} className="text-emerald-300" />
//                   </div>

//                   <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
//                     <motion.div
//                       initial={{ width: "0%" }}
//                       animate={{ width: "68%" }}
//                       transition={{ duration: 1.4, delay: 0.6 }}
//                       className="h-full rounded-full bg-emerald-400"
//                     />
//                   </div>

//                   <div className="mt-2 flex justify-between text-xs text-slate-300">
//                     <span>Your learning journey</span>
//                     <span>Keep going</span>
//                   </div>
//                 </div>

//                 <div className="mt-4 grid grid-cols-2 gap-3">
//                   <div className="rounded-2xl bg-emerald-400 p-4 text-brand-950">
//                     <Sparkles size={19} />
//                     <div className="mt-3 text-sm font-bold">
//                       Learn something new
//                     </div>
//                   </div>
//                   <div className="rounded-2xl bg-white/10 p-4">
//                     <BookOpen size={19} className="text-emerald-300" />
//                     <div className="mt-3 text-sm font-bold">
//                       Grow your skills
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, 7, 0], rotate: [0, 1, 0] }}
//               transition={{
//                 duration: 4,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//               className="absolute -left-3 top-12 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:block lg:-left-10"
//             >
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
//                   <Zap size={21} />
//                 </div>
//                 <div>
//                   <div className="text-sm font-bold text-slate-900">
//                     Keep learning
//                   </div>
//                   <div className="mt-1 text-xs text-slate-500">
//                     One step at a time
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       <section className="border-y border-slate-200/70 bg-white">
//         <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
//           <div className="mx-auto max-w-2xl text-center">
//             <div className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
//               Built around your growth
//             </div>
//             <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
//               Find your next skill
//             </h2>
//             <p className="mt-4 leading-7 text-slate-600">
//               Explore learning paths designed to help you move
//               from curiosity to capability.
//             </p>
//           </div>

//           <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             {topics.map((topic, index) => {
//               const Icon = topic.icon;

//               return (
//                 <motion.div
//                   key={topic.title}
//                   initial={{ opacity: 0, y: 18 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true, amount: 0.2 }}
//                   transition={{ delay: index * 0.1 }}
//                   whileHover={{ y: -5 }}
//                   className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-soft sm:p-7"
//                 >
//                   <div
//                     className={`flex h-12 w-12 items-center justify-center rounded-2xl ${topic.color}`}
//                   >
//                     <Icon size={23} />
//                   </div>

//                   <h3 className="mt-5 text-lg font-bold text-brand-950">
//                     {topic.title}
//                   </h3>
//                   <p className="mt-2 text-sm text-slate-600">
//                     {topic.detail}
//                   </p>

//                   <Link
//                     to="/courses"
//                     className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900"
//                   >
//                     Explore courses
//                     <ArrowRight size={16} />
//                   </Link>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//         <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-emerald-100 p-7 sm:p-10 lg:flex-row lg:items-center lg:p-14">
//           <div className="max-w-2xl">
//             <div className="text-xs font-bold uppercase tracking-[0.17em] text-emerald-800">
//               Your journey begins today
//             </div>
//             <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
//               Invest in the skills you want tomorrow.
//             </h2>
//             <p className="mt-4 max-w-xl leading-7 text-slate-700">
//               Explore our courses, choose what matters to you,
//               and learn at your own pace.
//             </p>
//           </div>

//           <Link
//             to="/courses"
//             className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-800"
//           >
//             Browse all courses
//             <ArrowRight size={18} />
//           </Link>
//         </div>
//       </section>
//     </main>
//   );
// }



import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  CircleDollarSign,
  ClipboardCheck,
  FileText,
  Gauge,
  LineChart,
  RefreshCw,
  Target,
  Users,
  Wallet,
  TrendingUp,
  Lightbulb,
} from "lucide-react";

const benefits = [
  "Practical steps for small-business owners",
  "Worksheets to turn ideas into action",
  "Focus on profitable growth, not sales alone",
];

const growthLevers = [
  {
    icon: Users,
    number: "01",
    title: "More customers",
    description:
      "Reach new buyers through referrals, local visibility, partnerships, and digital channels.",
  },
  {
    icon: Target,
    number: "02",
    title: "Better conversion",
    description:
      "Turn more enquiries into customers with faster replies, clear offers, and consistent follow-up.",
  },
  {
    icon: TrendingUp,
    number: "03",
    title: "Higher order value",
    description:
      "Increase average spending with relevant bundles, upgrades, add-ons, and smarter pricing.",
  },
  {
    icon: RefreshCw,
    number: "04",
    title: "More frequent purchases",
    description:
      "Give existing customers useful reasons and reminders to return.",
  },
  {
    icon: Wallet,
    number: "05",
    title: "Better profitability",
    description:
      "Protect margins, control costs, reduce wastage, and manage cash more carefully.",
  },
];

const chapters = [
  {
    number: "01",
    title: "Why More Sales Doesn't Always Mean More Profit",
    description:
      "Understand revenue, profit, and cash. Recognise the discount trap and identify costs that quietly reduce your earnings.",
    icon: CircleDollarSign,
    tag: "Profit fundamentals",
  },
  {
    number: "02",
    title: "The Five Levers of Business Growth",
    description:
      "Discover five practical ways to improve sales and profitability, and learn which lever to work on first.",
    icon: LineChart,
    tag: "Growth strategy",
  },
  {
    number: "03",
    title: "Find Your Biggest Sales Problem",
    description:
      "Examine your sales funnel, identify where potential customers drop off, and choose one measurable problem to fix.",
    icon: Gauge,
    tag: "Business diagnosis",
  },
];

const resources = [
  {
    icon: ClipboardCheck,
    title: "Practical worksheets",
    description:
      "Record business numbers, score your growth levers, and identify your biggest sales problem.",
  },
  {
    icon: FileText,
    title: "Action steps and checklists",
    description:
      "Turn each chapter into specific actions you can implement and measure.",
  },
  {
    icon: Target,
    title: "Simple business formulas",
    description:
      "Understand sales growth, discount impact, profit margins, and sales-funnel conversion.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-slate-50 text-slate-900">
      {/* Product hero */}
      <section className="relative">
        <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-60 h-72 w-72 rounded-full bg-teal-100/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.13em] text-emerald-800 shadow-sm sm:text-sm">
              <Lightbulb size={16} />
              BIZUPGRADE Business Playbook
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-brand-950 sm:text-5xl lg:text-6xl">
              Increase sales.
              <span className="mt-1 block text-emerald-600">
                Protect your profit.
              </span>
              <span className="mt-1 block">Grow smarter.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Discover practical ways to increase sales without increasing
              your budget. Learn to improve operations, convert more enquiries,
              manage costs, and build a business that can grow.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/courses"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-950 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-950/10 transition hover:-translate-y-0.5 hover:bg-emerald-800"
              >
                Explore the guide
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/register"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-emerald-300 hover:bg-emerald-50"
              >
                Create an account
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="mt-8 space-y-3">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-slate-600"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  {benefit}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="rounded-[28px] border border-slate-200 bg-white p-3 shadow-2xl shadow-emerald-950/10 sm:p-5">
              <div className="relative overflow-hidden rounded-[22px] bg-[#102650] p-6 text-white sm:p-9">
                <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
                <div className="absolute -right-8 -top-12 h-48 w-48 rounded-full bg-blue-400/10" />

                <div className="relative">
                  <div className="text-xs font-bold tracking-[0.25em] text-emerald-300">
                    BIZUPGRADE
                  </div>

                  <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                    A practical business playbook
                  </p>

                  <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                    HOW TO
                    <br />
                    INCREASE SALES
                    <br />
                    WITHOUT INCREASING
                    <br />
                    YOUR BUDGET
                  </h2>

                  <p className="mt-5 max-w-sm text-sm leading-6 text-blue-100/80">
                    A step-by-step system for small-business owners to improve
                    sales, operations, costs, and profitability.
                  </p>

                  <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400 text-[#102650]">
                      <BookOpen size={23} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">
                        Learn Less. Implement More.
                      </p>
                      <p className="mt-1 text-xs text-blue-200">
                        Worksheets · Checklists · Formulas
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 -left-2 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:block lg:-left-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <TrendingUp size={21} />
                </div>
                <div>
                  <p className="text-sm font-bold">Grow profitably</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Make better business decisions
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main promise */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <CircleDollarSign size={23} />
            </div>
            <div>
              <h3 className="font-bold text-brand-950">
                Understand your numbers
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Separate revenue, profit, and cash so you can see what your
                business is really earning.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Target size={23} />
            </div>
            <div>
              <h3 className="font-bold text-brand-950">
                Find the real problem
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Diagnose where enquiries, sales, repeat purchases, or profit
                are being lost before choosing a solution.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
              <ClipboardCheck size={23} />
            </div>
            <div>
              <h3 className="font-bold text-brand-950">
                Take measurable action
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Use the guide's worksheets and action steps to focus on one
                improvement at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The five growth levers */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
            A practical growth framework
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
            Five levers to grow your business
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            The guide explains five areas to work on: attracting customers,
            converting enquiries, increasing order value, encouraging repeat
            purchases, and improving profitability.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {growthLevers.map((lever, index) => {
            const Icon = lever.icon;

            return (
              <motion.article
                key={lever.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.07 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <Icon size={23} />
                  </div>
                  <span className="text-sm font-bold tracking-widest text-slate-300">
                    {lever.number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-brand-950">
                  {lever.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {lever.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Part 1 chapters */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              Inside the guide · Part 1
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
              Start with the Sales Growth Mindset
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Before investing more money or effort, learn to understand your
              numbers, identify opportunities, and choose the right problem to
              solve first.
            </p>
          </div>

          <div className="mt-9 space-y-4">
            {chapters.map((chapter, index) => {
              const Icon = chapter.icon;

              return (
                <motion.article
                  key={chapter.number}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: index * 0.08 }}
                  className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                    <Icon size={23} />
                  </div>

                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                        Chapter {chapter.number}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-500">
                        {chapter.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-brand-950">
                      {chapter.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {chapter.description}
                    </p>
                  </div>

                  <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-white text-slate-400 sm:flex">
                    <ArrowRight size={18} />
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-emerald-950 p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="text-xl font-bold">
                Put the ideas into practice
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-emerald-100/80">
                Work through the guide's action steps, review your numbers,
                and identify one improvement to focus on.
              </p>
            </div>

            <Link
              to="/courses"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-emerald-950 transition hover:bg-emerald-300"
            >
              Explore products
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Practical resources */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
            Learn less. Implement more.
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
            More than just reading
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            The guide is designed to help business owners apply ideas to their
            own businesses using structured exercises and practical tools.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {resources.map((resource, index) => {
            const Icon = resource.icon;

            return (
              <motion.article
                key={resource.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon size={23} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-brand-950">
                  {resource.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {resource.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Closing CTA and disclaimer */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-emerald-100 p-7 sm:p-10 lg:p-14">
          <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.17em] text-emerald-800">
                Your next step starts here
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
                Build a stronger business with the resources you already have.
              </h2>
              <p className="mt-4 leading-7 text-slate-700">
                Explore the available learning materials and choose a resource
                that matches your business goals.
              </p>
            </div>

            <Link
              to="/courses"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-800"
            >
              Browse all products
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-5xl text-center text-xs leading-5 text-slate-500">
          BIZUPGRADE content is for general educational and informational
          purposes. Business outcomes vary depending on the market, product,
          pricing, competition, effort, and execution. The guide does not
          guarantee any particular sales, income, or profit results and is
          not a substitute for professional legal, financial, tax, or
          accounting advice.
        </p>
  
      </section>
    </main>
  );
}

