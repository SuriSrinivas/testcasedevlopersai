import { ArrowRight, BrainCircuit, Code2, GitBranch, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  { icon: Code2, title: "Repository-aware tests", text: "Generate unit, integration, API, and edge-case tests from code context." },
  { icon: BrainCircuit, title: "Memory retrieval", text: "Use historical generations and feedback to improve future outputs." },
  { icon: GitBranch, title: "Project workspaces", text: "Organize repositories, analysis summaries, generations, exports, and chat." },
  { icon: ShieldCheck, title: "Secure foundation", text: "JWT auth, password hashing, validation, and upload safety from the start." }
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-4 py-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">AI QA Automation</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            TestForge AI
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Build a developer-focused platform that understands repositories, generates strong test cases, and improves through feedback and embeddings.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="inline-flex items-center gap-2 rounded-md bg-cyan-400 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-300"
              to="/signup"
            >
              Start building <ArrowRight size={18} />
            </Link>
            <Link
              className="inline-flex items-center rounded-md border border-slate-700 px-5 py-3 font-semibold text-slate-100 hover:bg-slate-900"
              to="/login"
            >
              Log in
            </Link>
          </div>
        </div>
        <div className="grid gap-4">
          {features.map((feature) => (
            <article className="rounded-lg border border-slate-800 bg-slate-900 p-5" key={feature.title}>
              <feature.icon className="mb-4 text-cyan-300" size={24} />
              <h2 className="text-lg font-semibold text-white">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
