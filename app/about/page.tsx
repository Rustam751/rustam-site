import type { Metadata } from "next";
import SectionTitle from "../components/SectionTitle";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "About Rustam (Russ) Mukhtarov — ML/AI Engineer and M.S. candidate in AI/Data Science. How I work, what I'm focused on, and my graduate thesis.",
};

const quickFacts = [
  ["Location", "San Francisco, CA"],
  ["Role", "ML/AI Engineer · Graduate Researcher @ SFSU"],
  ["Languages", "English, Russian, Turkish, Azerbaijani · Spanish (beginner)"],
  ["Stack", "Python, PyTorch, FastAPI, Docker, TypeScript, Next.js"],
  ["Interests", "RAG & LLM evaluation, computer vision, medical imaging"],
];

const doCards = [
  ["RAG & LLM systems", "Grounded, citation-backed pipelines with evaluation harnesses and hallucination guards."],
  ["ML deployment", "PyTorch models served behind FastAPI — Dockerized, tested, and wired into CI."],
  ["Computer vision & medical imaging", "Transfer learning, 3D segmentation, and Grad-CAM explainability."],
];

const principles = [
  ["Prototype to learn", "Real users > perfect plans. Ship, test, iterate."],
  ["Clarity beats clever", "Reduce steps; raise confidence; respect attention."],
  ["Make it trustworthy", "Good defaults, safe affordances, visible state."],
];

export default function AboutPage() {
  return (
    <div className="pt-10 md:pt-14">
      <SectionTitle
        as="h1"
        eyebrow="About"
        title="Who I am, and how I work"
        subtitle="What I build, and what I'm exploring next."
      />

      {/* Wide screens: intro and "What I do" on the left, quick facts on the
          right. Phones: intro, quick facts, then "What I do". */}
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_320px] md:grid-rows-[auto_1fr] md:gap-x-10 md:gap-y-12">
        <div className="space-y-4 text-[var(--text-muted)] leading-relaxed md:col-start-1 md:row-start-1">
          <p>
            I&apos;m <strong className="text-[var(--text)]">Rustam (Russ) Mukhtarov</strong>, an{" "}
            <strong className="text-[var(--text)]">ML/AI Engineer</strong> and M.S. candidate in
            AI/Data Science at San Francisco State University, with 3+ years building and deploying
            production ML pipelines. I turn models into usable software: APIs, evaluation pipelines,
            Dockerized services, and clean interfaces.
          </p>
          <p>
            My recent work spans citation-grounded RAG systems, a private LLM assistant with
            long-term memory, deployed ML inference APIs, and 3D deep learning for medical imaging,
            plus bug fixes merged into Home Assistant and other open-source projects. I care about honest evaluation, reproducibility, and
            shipping systems people can actually run — tests, CI, and Docker included.
          </p>
        </div>

        <aside className="card h-max p-5 md:col-start-2 md:row-span-2 md:row-start-1">
          <h2 className="text-sm font-semibold">Quick facts</h2>
          <dl className="mt-3 space-y-2.5 text-sm">
            {quickFacts.map(([k, v]) => (
              <div key={k}>
                <dt className="meta">{k}</dt>
                <dd className="text-[var(--text-muted)]">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 grid grid-cols-2 gap-2 text-sm">
            <a href="/resume/Russ_Mukhtar_CV.pdf" className="btn justify-center !py-2">Résumé</a>
            <a href="https://github.com/Rustam751" target="_blank" rel="noreferrer" className="btn justify-center !py-2">GitHub</a>
            <a href="https://www.linkedin.com/in/russmukhtar" target="_blank" rel="noreferrer" className="btn justify-center !py-2 col-span-2">LinkedIn</a>
          </div>
        </aside>

        {/* What I do */}
        <section className="max-md:pt-10 md:col-start-1 md:row-start-2">
          <h2 className="h-sub">What I do</h2>
          <p className="mt-3 text-[var(--text-muted)] leading-relaxed">
            I take ML from notebook to deployed service: data prep, training, evaluation, serving, and
            the interface on top. I&apos;m comfortable moving across model pipelines, backends, and
            frontends — prioritizing correctness, reproducibility, and measurable outcomes.
          </p>
          <div className="mt-6 grid gap-y-5">
            {doCards.map(([t, d]) => (
              <div key={t} className="rule-col">
                <div className="font-medium">{t}</div>
                <div className="mt-1 text-sm text-[var(--text-muted)]">{d}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Current focus */}
      <section className="section">
        <h2 className="h-sub">Current focus</h2>
        <ul className="mt-4 space-y-2.5 text-[var(--text-muted)]">
          {[
            "Hybrid retrieval (BM25 + dense) and evaluation harnesses for RAG systems.",
            "3D U-Net segmentation of micro-CT data for my graduate thesis.",
            "Making deployed models trustworthy: grounding, abstention, and explainability.",
          ].map((t) => (
            <li key={t} className="flex gap-2.5">
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
              <span className="leading-relaxed">{t}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Thesis */}
      <section className="section">
        <h2 className="h-sub">Graduate thesis</h2>
        <div className="card mt-4 p-6">
          <p className="text-[var(--text-muted)] leading-relaxed">
            <strong className="text-[var(--text)]">
              AI-Assisted Medial-Axis Modeling of the Human Fallopian Tube
            </strong>{" "}
            — building a 3D deep-learning pipeline (PyTorch, MONAI) for lumen segmentation
            (target Dice ≥ 0.85) and centerline extraction with geometric descriptors (radius,
            curvature, torsion). Includes a Python toolkit (VTK/VMTK/SciPy) for quantitative analysis
            and dataset reproducibility. Advised by Prof. Kazunori Okada.
          </p>
        </div>
      </section>

      {/* Principles */}
      <section className="section">
        <h2 className="h-sub">Principles I work by</h2>
        <div className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-3">
          {principles.map(([t, d]) => (
            <div key={t} className="rule-col">
              <div className="font-medium">{t}</div>
              <div className="mt-1 text-sm text-[var(--text-muted)]">{d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Beyond work */}
      <section className="section">
        <h2 className="h-sub">Beyond work</h2>
        <p className="mt-3 text-[var(--text-muted)] leading-relaxed max-w-2xl">
          I lift, swim, and play basketball to reset my brain. Music (piano &amp; guitar) keeps me
          curious and patient. I enjoy learning languages and exploring SF&apos;s food scene.
        </p>
      </section>
    </div>
  );
}
