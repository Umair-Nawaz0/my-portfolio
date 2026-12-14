const projects = [
  { name: "Wayfind", role: "Contributor", desc: "Live student-opportunity platform with AI matching, CV analysis and a streaming assistant.", tech: ["Next.js", "Supabase", "Gemini", "LangGraph"], href: "https://github.com/ArifAli8866/opportunity-hub" },
  { name: "Axeom StudioOS", role: "Solo build", desc: "AI studio operating system with tested FastAPI backend and Next.js frontend.", tech: ["FastAPI", "Next.js", "Gemini", "PostgreSQL"], href: "https://github.com/Umair-Nawaz0/axeom-studioos" },
  { name: "Nextora / Appointment Assistant", role: "Solo build", desc: "AI appointment platform: booking chat, conflict-free slots, reminders and workflow automation.", tech: ["FastAPI", "React", "PostgreSQL", "n8n", "Docker"], href: "https://github.com/Umair-Nawaz0/appointment-assistant" },
  { name: "NetGuard NIDPS", role: "Testing contributor", desc: "Network intrusion detection lab project. I own testing: 292 tests passing in CI.", tech: ["Python", "Pytest", "PostgreSQL", "CI"], href: "https://github.com/arslantariq364/netguard-nidps" },
];
const mlProjects = [
  ["Loan Default Risk", "Decision tree · recall 0.750", "https://github.com/Umair-Nawaz0/decision-tree-loan-default-risk-prediction"],
  ["Credit Card Fraud", "SVM · F1 0.751", "https://github.com/Umair-Nawaz0/svm-credit-card-fraud-detection"],
  ["Titanic Survival", "Logistic regression · AUC 0.883", "https://github.com/Umair-Nawaz0/logistic-regression-titanic-survival-prediction"],
  ["Heart Disease", "Decision tree · accuracy 0.787", "https://github.com/Umair-Nawaz0/decision-tree-heart-disease-prediction"],
  ["Diabetes Prediction", "KNN · accuracy 0.753", "https://github.com/Umair-Nawaz0/knn-diabetes-prediction"],
  ["Customer Segmentation", "KMeans · silhouette 0.555", "https://github.com/Umair-Nawaz0/kmeans-customer-segmentation"],
  ["Hierarchical Clustering", "Customer segments · Online Retail", "https://github.com/Umair-Nawaz0/hierarchical-clustering-customer-segmentation"],
  ["Salary Prediction", "Linear regression", "https://github.com/Umair-Nawaz0/linear-regression-employee-salary-prediction"],
] as const;
const certificates = [
  ["Full-Stack Web Development Bootcamp", "Udemy · Angela Yu · 2026"],
  ["The Git & GitHub Bootcamp", "Udemy · Colt Steele · 2026"],
  ["Code Rush Competition", "ACM & IEEE, FAST-NUCES · Fall 2026"],
  ["FAST Problem Solving Challenge", "ACM, FAST-NUCES · Fall 2026"],
] as const;
const skills: [string, string[]][] = [
  ["AI", ["LangGraph", "RAG", "AI Agents", "Gemini", "Prompt Engineering"]],
  ["Backend", ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker"]],
  ["Frontend", ["Next.js", "React", "TypeScript", "Tailwind CSS"]],
  ["ML & Tools", ["Scikit-learn", "Pandas", "NumPy", "Git", "n8n", "Supabase"]],
];
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
      <header>
        <p className="text-sm font-medium text-neutral-500">FAST-NUCES · CS 2024–2028 · Pakistan · Remote</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">Sardar Umair Nawaz Khan</h1>
        <p className="mt-3 text-xl text-neutral-700">AI/ML Engineer — Generative AI, RAG &amp; Agentic AI</p>
        <p className="mt-4 max-w-xl leading-relaxed text-neutral-600">I build AI chatbots, booking automation and LLM products with LangGraph, FastAPI and Next.js.</p>
        <nav aria-label="Primary" className="mt-7 flex flex-wrap gap-3">
          <a href="https://github.com/Umair-Nawaz0" className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700">GitHub</a>
          <a href="https://www.linkedin.com/in/sardar-umair-nawaz-khan/" className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-800 transition hover:border-neutral-900">LinkedIn</a>
          <a href="mailto:sardarumairnawazkhan@gmail.com" className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-800 transition hover:border-neutral-900">Email</a>
        </nav>
      </header>
      <section aria-labelledby="projects" className="mt-20">
        <h2 id="projects" className="text-sm font-semibold uppercase tracking-widest text-neutral-500">Projects</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <a key={p.name} href={p.href} className="rounded-2xl border border-neutral-200 p-5 transition hover:border-neutral-900">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-semibold text-neutral-900">{p.name}</h3>
                <span className="shrink-0 text-xs text-neutral-500">{p.role}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.desc}</p>
              <p className="mt-4 text-xs font-medium text-neutral-500">{p.tech.join(" · ")}</p>
            </a>
          ))}
        </div>
        <h3 className="mt-10 text-sm font-semibold text-neutral-900">Machine learning projects</h3>
        <p className="mt-1 text-sm text-neutral-500">Leakage-fixed, honest metrics.</p>
        <ul className="mt-4 divide-y divide-neutral-100">
          {mlProjects.map(([name, detail, href]) => (
            <li key={name}><a href={href} className="flex flex-wrap items-baseline justify-between gap-x-4 py-2.5 text-sm transition hover:text-neutral-500"><span className="font-medium text-neutral-900">{name}</span><span className="text-neutral-500">{detail}</span></a></li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="certificates" className="mt-20">
        <h2 id="certificates" className="text-sm font-semibold uppercase tracking-widest text-neutral-500">Certificates</h2>
        <ul className="mt-6 divide-y divide-neutral-100">
          {certificates.map(([name, detail]) => (
            <li key={name} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3 text-sm"><span className="font-medium text-neutral-900">{name}</span><span className="text-neutral-500">{detail}</span></li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="skills" className="mt-20">
        <h2 id="skills" className="text-sm font-semibold uppercase tracking-widest text-neutral-500">Skills</h2>
        <dl className="mt-6 space-y-4">
          {skills.map(([group, items]) => (
            <div key={group} className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <dt className="w-24 shrink-0 text-sm font-semibold text-neutral-900">{group}</dt>
              <dd className="flex flex-wrap gap-2">{items.map((s) => (<span key={s} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">{s}</span>))}</dd>
            </div>
          ))}
        </dl>
      </section>
      <footer className="mt-20 border-t border-neutral-200 pt-8 text-sm text-neutral-500">
        <p>Open to remote AI internships and freelance automation work. <a href="mailto:sardarumairnawazkhan@gmail.com" className="font-medium text-neutral-900 underline underline-offset-4">sardarumairnawazkhan@gmail.com</a></p>
      </footer>
    </main>
  );
}
