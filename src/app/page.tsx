import Image from "next/image";
import MobileNav from "@/components/MobileNav";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  CalendarCheck,
  Compass,
  Crown,
  Download,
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
    highlight: "14 of 26 PRs",
    highlightLabel: "authored by me",

  },
  {
    name: "Axeom StudioOS",
    role: "Solo build",
    desc: "AI studio operating system with a tested FastAPI backend.",
    tech: ["FastAPI", "Next.js", "Gemini", "PostgreSQL"],
    href: "https://github.com/Umair-Nawaz0/axeom-studioos",
    icon: Bot,
    highlight: "CI passing",
    highlightLabel: "tested FastAPI backend",

  },
  {
    name: "Nextora",
    role: "Solo build",
    desc: "AI appointment platform — booking chat, smart slots, reminders.",
    tech: ["FastAPI", "React", "PostgreSQL", "n8n", "Docker"],
    href: "https://github.com/Umair-Nawaz0/appointment-assistant",
    icon: CalendarCheck,
    highlight: "Multi-tenant",
    highlightLabel: "booking + reminders",

  },
  {
    name: "NetGuard NIDPS",
    role: "Testing contributor",
    desc: "Network intrusion detection. I own testing — 292 tests in CI.",
    tech: ["Python", "Pytest", "PostgreSQL", "CI"],
    href: "https://github.com/arslantariq364/netguard-nidps",
    icon: ShieldCheck,
    highlight: "292 tests",
    highlightLabel: "passing in CI",

  },
];

const mlProjects = [
  {
    name: "Loan Default Risk",
    metric: "Recall 0.750",
    href: "https://github.com/Umair-Nawaz0/decision-tree-loan-default-risk-prediction",
    tag: "Decision Tree",
    desc: "German Credit data — flags risky borrowers.",
  },
  {
    name: "Credit Card Fraud",
    metric: "F1 0.751",
    href: "https://github.com/Umair-Nawaz0/svm-credit-card-fraud-detection",
    tag: "SVM",
    desc: "Imbalanced transactions, leakage-fixed pipeline.",
  },
  {
    name: "Titanic Survival",
    metric: "AUC 0.883",
    href: "https://github.com/Umair-Nawaz0/logistic-regression-titanic-survival-prediction",
    tag: "Logistic Regression",
    desc: "Passenger survival from tabular features.",
  },
  {
    name: "Heart Disease",
    metric: "Accuracy 0.787",
    href: "https://github.com/Umair-Nawaz0/decision-tree-heart-disease-prediction",
    tag: "Decision Tree",
    desc: "Deduplicated data — honest accuracy, no leakage.",
  },
  {
    name: "Diabetes Prediction",
    metric: "Accuracy 0.753",
    href: "https://github.com/Umair-Nawaz0/knn-diabetes-prediction",
    tag: "KNN",
    desc: "Pima dataset diabetes risk prediction.",
  },
  {
    name: "Customer Segmentation",
    metric: "Silhouette 0.555",
    href: "https://github.com/Umair-Nawaz0/kmeans-customer-segmentation",
    tag: "K-Means",
    desc: "Mall customers grouped into 5 segments.",
  },
  {
    name: "Hierarchical Clustering",
    metric: "Rerun pending",
    href: "https://github.com/Umair-Nawaz0/hierarchical-clustering-customer-segmentation",
    tag: "Hierarchical",
    desc: "Online Retail customer clusters by behaviour.",
  },
  {
    name: "Salary Prediction",
    metric: "R² unverified",
    href: "https://github.com/Umair-Nawaz0/linear-regression-employee-salary-prediction",
    tag: "Linear Regression",
    desc: "Employee salary prediction; source CSV lost.",
  },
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
        <div className="absolute right-[-10rem] top-1/3 h-80 w-80 rounded-full bg-emerald-400/5 blur-3xl" />
      </div>

      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0f1e]/80 backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8"
        >
          <a href="#top" className="text-lg font-bold tracking-tight text-white">
            Umair<span className="text-emerald-400">.</span>
          </a>
          <div className="flex items-center gap-3 sm:gap-8">
            <div className="order-2 flex items-center sm:order-1">
              <MobileNav />
            </div>
            <a
              href="mailto:sardarumairnawazkhan@gmail.com"
              className="order-1 rounded-full bg-emerald-300 px-4 py-2 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-emerald-200 sm:order-2"
            >
              Hire me
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* hero */}
        <section className="grid items-center gap-10 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-emerald-300/50 bg-emerald-400/20 px-4 py-1.5 text-sm font-extrabold tracking-wide text-emerald-100 shadow-sm shadow-emerald-400/10">
              <span
                aria-hidden
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-300 ring-2 ring-emerald-300/30 motion-safe:animate-pulse"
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
                className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-6 py-3 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-emerald-200"
              >
                View my work <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/Umair-Nawaz0"
                className="rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:border-emerald-400/40 hover:bg-white/10"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/sardar-umair-nawaz-khan/"
                className="rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:border-emerald-400/40 hover:bg-white/10"
              >
                LinkedIn
              </a>
              <a
                href="/Sardar_Umair_Nawaz_Khan_CV.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-6 py-3 text-sm font-extrabold text-emerald-200 shadow-sm transition hover:bg-emerald-400/20"
              >
                <Download aria-hidden className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </div>
          <div className="relative mx-auto lg:mx-0">
            <div aria-hidden className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-emerald-400/20 to-emerald-400/5 blur-xl" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-black/40 ring-1 ring-white/15">
              <Image
                src="/images/profile/profile.webp"
                alt="Portrait of Sardar Umair Nawaz Khan"
                width={280}
                height={280}
                priority
                className="block h-44 w-44 object-cover brightness-[0.92] contrast-[1.05] saturate-[0.88] sm:h-56 sm:w-56 lg:h-64 lg:w-64"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0f1e]/45 via-transparent to-emerald-400/10 mix-blend-multiply"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-emerald-300/20"
              />
            </div>
          </div>
        </section>

        {/* stats */}
        <section aria-label="Highlights" className="grid grid-cols-2 gap-3 pb-20 sm:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 text-center">
              <p className="text-2xl font-extrabold text-emerald-300">{value}</p>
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
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] transition duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-white/[0.08]"
              >
                <div className="relative flex h-[4.5rem] items-center justify-between overflow-hidden bg-gradient-to-br from-emerald-500/20 via-emerald-500/5 to-transparent px-5">
                  <span aria-hidden className="pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 select-none text-7xl font-extrabold leading-none text-emerald-400/10">{p.name.charAt(0)}</span>
                  <span className="relative flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10"><p.icon aria-hidden className="h-6 w-6 text-emerald-300" /></span>
                    <span>
                      <span className="block text-base font-extrabold leading-tight text-white">{p.highlight}</span>
                      <span className="block text-xs font-semibold text-emerald-200">{p.highlightLabel}</span>
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="relative h-5 w-5 text-slate-300 transition group-hover:text-emerald-300"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold text-white">{p.name}</h3>
                    <span className="shrink-0 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-bold text-emerald-200">
                      {p.role}
                    </span>
                  </div>
                  <p className="mt-2 min-h-10 text-sm leading-relaxed text-slate-200">{p.desc}</p>
                  <ul aria-label="Tech stack" className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {p.tech.map((t) => (
                      <li key={t} className="rounded-md border border-white/15 bg-white/[0.08] px-2 py-1 text-[11px] font-semibold text-slate-100">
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
            {mlProjects.map((m) => (
              <li key={m.name}>
                <a
                  href={m.href}
                  className="group flex h-full flex-col gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-white/[0.08]"
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{m.name}</span>
                    <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-emerald-300" />
                  </span>
                  <span className="text-xs leading-relaxed text-slate-200">{m.desc}</span>
                  <span className="mt-auto flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-xs font-bold text-emerald-300">{m.metric}</span>
                    <span className="rounded-md border border-white/15 bg-white/[0.08] px-2 py-0.5 text-[11px] font-semibold text-slate-100">{m.tag}</span>
                  </span>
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
                className="flex h-full flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition hover:border-emerald-400/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10">
                  <Award aria-hidden className="h-5 w-5 text-emerald-300" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-white">{cert.name}</span>
                  <span className="mt-0.5 block text-xs font-medium text-slate-200">{cert.detail}</span>
                </span>
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-300 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-emerald-200"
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
              <div key={group} className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition hover:border-emerald-400/40">
                <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-300">{group}</h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {items.map((s) => (
                    <li key={s} className="rounded-md border border-white/20 bg-white/[0.10] px-2.5 py-1.5 text-xs font-bold text-white">{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* contact */}
        <section aria-labelledby="contact" className="pb-20">
          <div className="rounded-[2rem] border border-emerald-400/20 bg-gradient-to-br from-emerald-400/10 via-white/[0.03] to-transparent px-6 py-12 text-center sm:px-12">
            <h2 id="contact" className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Let&apos;s build something with AI
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-200">
              Open to remote AI internships and freelance automation work.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="mailto:sardarumairnawazkhan@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-6 py-3 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-emerald-200"
              >
                <Mail aria-hidden className="h-4 w-4" /> Email me
              </a>
              <a
                href="https://www.linkedin.com/in/sardar-umair-nawaz-khan/"
                className="rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:border-emerald-400/40 hover:bg-white/10"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/Umair-Nawaz0"
                className="rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:border-emerald-400/40 hover:bg-white/10"
              >
                GitHub
              </a>
              <a
                href="https://www.chess.com/member/umair-nawaz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:border-emerald-400/40 hover:bg-white/10"
              >
                <Crown aria-hidden className="h-4 w-4 text-emerald-300" /> Chess.com · @umair-nawaz
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-slate-300 sm:px-8">
          <p>© 2026 Sardar Umair Nawaz Khan</p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Built with LangGraph · FastAPI · Next.js</span>
            <span aria-hidden className="text-slate-600">|</span>
            <a
              href="https://www.chess.com/member/umair-nawaz"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-300 underline decoration-emerald-400/50 underline-offset-2 transition hover:text-emerald-200"
            >
              Chess.com @umair-nawaz
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
