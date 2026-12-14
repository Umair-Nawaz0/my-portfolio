import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  CalendarCheck,
  Compass,
  Crown,
  FileText,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";

const projects = [
  {
    name: "Wayfind",
    role: "Contributor · Live",
    desc: "AI student-opportunity platform — matching, CV analysis, streaming assistant.",
    tech: ["Next.js", "Supabase", "Gemini", "LangGraph"],
    href: "https://github.com/ArifAli8866/opportunity-hub",
    icon: Compass,
    gradient: "from-emerald-500/25 via-teal-500/10 to-transparent",
    iconColor: "text-emerald-300",
  },
  {
    name: "Axeom StudioOS",
    role: "Solo build",
    desc: "AI studio operating system with a tested FastAPI backend.",
    tech: ["FastAPI", "Next.js", "Gemini", "PostgreSQL"],
    href: "https://github.com/Umair-Nawaz0/axeom-studioos",
    icon: Bot,
    gradient: "from-violet-500/25 via-indigo-500/10 to-transparent",
    iconColor: "text-violet-300",
  },
  {
    name: "Nextora",
    role: "Solo build",
    desc: "AI appointment platform — booking chat, smart slots, reminders.",
    tech: ["FastAPI", "React", "PostgreSQL", "n8n", "Docker"],
    href: "https://github.com/Umair-Nawaz0/appointment-assistant",
    icon: CalendarCheck,
    gradient: "from-sky-500/25 via-cyan-500/10 to-transparent",
    iconColor: "text-sky-300",
  },
  {
    name: "NetGuard NIDPS",
    role: "Testing contributor",
    desc: "Network intrusion detection. I own testing — 292 tests in CI.",
    tech: ["Python", "Pytest", "PostgreSQL", "CI"],
    href: "https://github.com/arslantariq364/netguard-nidps",
    icon: ShieldCheck,
    gradient: "from-amber-500/25 via-orange-500/10 to-transparent",
    iconColor: "text-amber-300",
  },
];

const mlProjects = [
  ["Loan Default Risk", "Recall 0.750", "https://github.com/Umair-Nawaz0/decision-tree-loan-default-risk-prediction"],
  ["Credit Card Fraud", "F1 0.751", "https://github.com/Umair-Nawaz0/svm-credit-card-fraud-detection"],
  ["Titanic Survival", "AUC 0.883", "https://github.com/Umair-Nawaz0/logistic-regression-titanic-survival-prediction"],
  ["Heart Disease", "Accuracy 0.787", "https://github.com/Umair-Nawaz0/decision-tree-heart-disease-prediction"],
  ["Diabetes Prediction", "Accuracy 0.753", "https://github.com/Umair-Nawaz0/knn-diabetes-prediction"],
  ["Customer Segmentation", "Silhouette 0.555", "https://github.com/Umair-Nawaz0/kmeans-customer-segmentation"],
  ["Hierarchical Clustering", "Online Retail", "https://github.com/Umair-Nawaz0/hierarchical-clustering-customer-segmentation"],
  ["Salary Prediction", "Linear regression", "https://github.com/Umair-Nawaz0/linear-regression-employee-salary-prediction"],
] as const;

const certificates = [
  {
    name: "Full-Stack Web Development",
    detail: "Udemy · Angela Yu · 2026",
    href: "/certificates/udemy-full-stack-web-development.pdf",
  },
  {
    name: "The Git & GitHub Bootcamp",
    detail: "Udemy · Colt Steele · 2026",
    href: "/certificates/udemy-git-github-bootcamp.pdf",
  },
  {
    name: "Code Rush Competition",
    detail: "ACM & IEEE · FAST-NUCES · 2026",
    href: "/certificates/code-rush-fall-2026.pdf",
  },
  {
    name: "FAST Problem Solving Challenge",
    detail: "ACM · FAST-NUCES · 2026",
    href: "/certificates/fast-problem-solving-challenge-fall-2026.pdf",
  },
] as const;

const skills: [string, string[]][] = [
  ["AI", ["LangGraph", "RAG", "AI Agents", "Gemini", "Prompt Engineering"]],
  ["Backend", ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker"]],
  ["Frontend", ["Next.js", "React", "TypeScript", "Tailwind CSS"]],
  ["ML & Tools", ["Scikit-learn", "Pandas", "NumPy", "Git", "n8n", "Supabase"]],
];

const stats = [
  ["4", "Featured projects"],
  ["8", "ML projects"],
  ["292", "Tests passing"],
  ["4", "Certificates"],
] as const;

function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <div className="flex items-center gap-4">
      <h2 id={id} className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
        {children}
      </h2>
      <span aria-hidden className="h-px flex-1 bg-slate-800" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute right-[-10rem] top-1/3 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0f1e]/80 backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8"
        >
          <a href="#top" className="text-lg font-bold tracking-tight text-white">
            Umair<span className="text-emerald-400">.</span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-200 sm:flex">
            <a href="#work" className="transition hover:text-white">Work</a>
            <a href="#ml" className="transition hover:text-white">ML</a>
            <a href="#certificates" className="transition hover:text-white">Certificates</a>
            <a href="#skills" className="transition hover:text-white">Skills</a>
          </div>
          <a
            href="mailto:sardarumairnawazkhan@gmail.com"
            className="rounded-full bg-emerald-300 px-4 py-2 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-emerald-200"
          >
            Hire me
          </a>
        </nav>
      </header>

      <main id="top" className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* hero */}
        <section className="fade-up grid items-center gap-10 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border-2 border-emerald-100 bg-emerald-300 px-4 py-1.5 text-sm font-extrabold tracking-wide text-slate-950 shadow-lg shadow-emerald-400/30">
              <span
                aria-hidden
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-950 ring-2 ring-slate-950/25 motion-safe:animate-pulse"
              />
              Open to remote AI work
            </p>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Sardar Umair
              <br />
              Nawaz Khan
            </h1>
            <p className="mt-4 text-xl font-semibold text-slate-200 sm:text-2xl">
              AI/ML Engineer — <span className="text-emerald-300">Generative AI, RAG &amp; Agentic AI</span>
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200">
              I build AI chatbots, booking automation and LLM products with
              LangGraph, FastAPI and Next.js.
            </p>
            <p className="mt-4 flex items-center gap-1.5 text-sm font-medium text-slate-200">
              <MapPin aria-hidden className="h-4 w-4" />
              Pakistan · FAST-NUCES CS 2024–2028 · Remote worldwide
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-slate-200"
              >
                View my work <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/Umair-Nawaz0"
                className="rounded-full border border-slate-400 bg-slate-800 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-slate-700 hover:text-white"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/sardar-umair-nawaz-khan/"
                className="rounded-full border border-slate-400 bg-slate-800 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-slate-700 hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href="https://www.chess.com/member/umair-nawaz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-slate-800 px-6 py-3 text-sm font-bold text-amber-200 shadow-sm transition hover:bg-slate-700 hover:text-amber-100"
              >
                <Crown aria-hidden className="h-4 w-4" /> Chess.com
              </a>
            </div>
          </div>
          <div className="relative mx-auto hidden lg:block">
            <div aria-hidden className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-emerald-400/30 to-indigo-500/20 blur-xl" />
            <Image
              src="/images/profile/profile.webp"
              alt="Portrait of Sardar Umair Nawaz Khan"
              width={280}
              height={280}
              priority
              className="relative h-64 w-64 rounded-[2rem] border border-white/10 object-cover"
            />
          </div>
        </section>

        {/* stats */}
        <section aria-label="Highlights" className="grid grid-cols-2 gap-3 pb-20 sm:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 text-center">
              <p className="text-2xl font-extrabold text-white">{value}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-200">{label}</p>
            </div>
          ))}
        </section>

        {/* projects */}
        <section aria-labelledby="work" className="scroll-mt-24 pb-20">
          <SectionHeading id="work">Featured work</SectionHeading>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {projects.map((p) => (
              <a
                key={p.name}
                href={p.href}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.08]"
              >
                <div className={`flex h-28 items-end justify-between bg-gradient-to-br ${p.gradient} p-5`}>
                  <p.icon aria-hidden className={`h-9 w-9 ${p.iconColor}`} />
                  <ArrowUpRight
                    aria-hidden
                    className="h-5 w-5 text-slate-300 transition group-hover:text-white"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold text-white">{p.name}</h3>
                    <span className="shrink-0 rounded-full bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-slate-100">
                      {p.role}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">{p.desc}</p>
                  <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <li key={t} className="rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] font-semibold text-slate-100">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ml */}
        <section aria-labelledby="ml" className="scroll-mt-24 pb-20">
          <SectionHeading id="ml">Machine learning</SectionHeading>
          <p className="mt-3 text-sm text-slate-300">Leakage-fixed. Honest metrics.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {mlProjects.map(([name, metric, href]) => (
              <li key={name}>
                <a
                  href={href}
                  className="group flex h-full flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition hover:border-emerald-400/40"
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{name}</span>
                    <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-emerald-300" />
                  </span>
                  <span className="text-xs font-bold text-emerald-200">{metric}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* certificates */}
        <section aria-labelledby="certificates" className="scroll-mt-24 pb-20">
          <SectionHeading id="certificates">Certificates</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {certificates.map((cert) => (
              <li
                key={cert.name}
                className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/15">
                  <Award aria-hidden className="h-5 w-5 text-amber-200" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-white">{cert.name}</span>
                  <span className="mt-0.5 block text-xs font-medium text-slate-200">{cert.detail}</span>
                </span>
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-300 px-4 py-2 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-amber-200 hover:text-slate-950"
                >
                  <FileText aria-hidden className="h-3.5 w-3.5" /> View certificate
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* skills */}
        <section aria-labelledby="skills" className="scroll-mt-24 pb-20">
          <SectionHeading id="skills">Skills</SectionHeading>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(([group, items]) => (
              <div key={group} className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-300">{group}</h3>
                <ul className="mt-4 space-y-2">
                  {items.map((s) => (
                    <li key={s} className="text-sm font-semibold text-slate-100">{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* contact */}
        <section aria-labelledby="contact" className="pb-20">
          <div className="rounded-[2rem] border border-emerald-400/20 bg-gradient-to-br from-emerald-400/10 via-white/[0.03] to-indigo-500/10 px-6 py-12 text-center sm:px-12">
            <h2 id="contact" className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Let&apos;s build something with AI
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-200">
              Open to remote AI internships and freelance automation work.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="mailto:sardarumairnawazkhan@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-6 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-emerald-200"
              >
                <Mail aria-hidden className="h-4 w-4" /> Email me
              </a>
              <a
                href="https://www.linkedin.com/in/sardar-umair-nawaz-khan/"
                className="rounded-full border border-slate-400 bg-slate-800 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-slate-700 hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/Umair-Nawaz0"
                className="rounded-full border border-slate-400 bg-slate-800 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-slate-700 hover:text-white"
              >
                GitHub
              </a>
              <a
                href="https://www.chess.com/member/umair-nawaz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-slate-800 px-6 py-3 text-sm font-bold text-amber-200 shadow-sm transition hover:bg-slate-700 hover:text-amber-100"
              >
                <Crown aria-hidden className="h-4 w-4" /> Chess.com · @umair-nawaz
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-slate-300 sm:px-8">
          <p>© 2026 Sardar Umair Nawaz Khan</p>
          <p>
            LangGraph · FastAPI · Next.js ·{" "}
            <a
              href="https://www.chess.com/member/umair-nawaz"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-200 underline decoration-amber-300/60 underline-offset-2 transition hover:text-amber-100"
            >
              Chess.com @umair-nawaz
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
