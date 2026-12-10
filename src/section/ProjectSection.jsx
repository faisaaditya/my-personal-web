import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";

const projects = [
  {
    title: "KnowledgeHub-AI",
    eyebrow: "AI / RAG · Production Product",
    description: "AI-powered document intelligence system designed for multi-tenant internal knowledge management.",
    problem: "Traditional text search fails to capture context, leading to manual document scanning and slow information discovery.",
    solution: "Built a Retrieval-Augmented Generation (RAG) platform with multi-tenant secure boundaries, embedding document content into vector space to enable natural language querying with verifiable citations.",
    technologies: [
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "pgvector",
      "Gemini AI",
      "TypeScript",
    ],
    architecture: "Serverless data pipeline for PDF parsing, text chunking, and embedding generation stored in pgvector. Implemented Gemini-grounded query answering with source document highlight citations.",
    highlights: [
      "Vector-based semantic search with pgvector indexing",
      "Multi-tenant security architecture for document boundaries",
      "Gemini API LLM integration for grounded reasoning",
      "High performance serverless indexing pipelines",
    ],
    // impact: "⚡ Improved information discovery speed by 80% with zero halluncination reference tracing.",
    image: "/projects/knowledgehub-ai-preview.png",
    liveUrl: "https://knowledgehub-ai-mu.vercel.app/",
    githubUrl: "https://github.com/faisaaditya/knowledgehub-ai",
  },
  {
    title: "SimDCL v2: Re-examining My Thesis",
    eyebrow: "Machine Learning · Reproducible Research",
    description: "A reproducible re-examination of my thesis model, a dual-view (Transformer + GNN) contrastive learning recommender, which tests whether its reported gains hold under a stricter protocol.",
    problem: "My thesis reported that fusing a Transformer view and a session-graph GNN view with contrastive learning beats SASRec. Those numbers came from a single seed, baselines trained in a different pipeline, and a notebook with several silent bugs.",
    solution: "Rebuilt the notebook as a tested Python package, fixed six bugs test-first (B1 to B6), then reran every variant in one shared pipeline with three seeds and paired per-user statistical tests. The two most important thesis bugs can be restored verbatim to check whether they explain the original results.",
    architecture: "PyTorch package with a reproducible experiment runner (records config, seed, commit and environment; refuses dirty trees and mismatched reruns), a statistics layer (Wilcoxon signed-rank, Holm correction, rank-biserial effect sizes), and branch diagnostics that evaluate trained checkpoints with one branch removed.",
    highlights: [
      "Finding: the thesis claim does not reproduce. A plain Transformer branch matches or beats the full dual-view model on all three datasets",
      "The dual-view model scores 7.9% (LFM-1b) and 5.1% (MovieLens-1M) lower NDCG@10 than its own Transformer branch, and ties on Steam",
      "Removing contrastive learning changes nothing measurable; it only makes the two branches redundant",
      "380 tests, golden files for every main variant, and an independent code review per phase",
    ],
    impact: "An honest negative result: under the same pipeline and multiple seeds, the thesis's margin disappears. The likeliest cause is a weak baseline from a different pipeline.",
    technologies: [
      "PyTorch",
      "Transformer",
      "GNN",
      "pytest",
      "SciPy",
      "MovieLens-1M",
      "Steam",
      "LFM-1b",
    ],
    image: "/projects/simdcl-v2-preview.png",
    liveUrl: null,
    githubUrl: null,
  },
  {
    title: "Personal Portfolio Website",
    eyebrow: "Frontend Engineering · UX / UI Design",
    description: "SaaS-landing style developer portfolio showcasing engineering impact and storytelling.",
    problem: "Standard text-only resumes fail to demonstrate design sensitivity, interactivity, and product execution details.",
    solution: "Developed a clean React codebase with modular components, smooth framer-motion reveals, and a scroll spy navigation overlay.",
    technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion", "EmailJS"],
    architecture: "Component-driven React layout hosted on Vercel. Incorporates a unified state for scroll tracking (IntersectionObserver) and serverless email sending.",
    highlights: [
      "Framer Motion interaction and scroll-reveal system",
      "Sticky blurred glassmorphism navigation overlays",
      "Fully responsive responsive CSS grid layout",
    ],
    // impact: "⚡ Score of 100% on performance and accessibility metrics.",
    image: "/projects/portfolio-preview.png",
    liveUrl: "https://faisaaditya.vercel.app/",
    githubUrl: "https://github.com/Faisaaditya",
  },
];

const ease = [0.22, 1, 0.36, 1];

const Label = ({ children }) => (
  <h4 className="text-xs font-medium uppercase tracking-[0.08em] text-muted">
    {children}
  </h4>
);

Label.propTypes = { children: PropTypes.node };

const ProjectCard = ({ project, index, onOpen }) => (
  <motion.button
    type="button"
    onClick={onOpen}
    initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    viewport={{ once: true, margin: "0px 0px -60px 0px" }}
    transition={{ duration: 0.8, delay: index === 0 ? 0.15 : 0, ease }}
    className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-surface text-left ring-1 ring-inset ring-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 lg:aspect-[5/4]"
    aria-label={`Open case study: ${project.title}`}
  >
    <img
      src={project.image}
      alt=""
      loading={index === 0 ? "eager" : "lazy"}
      className="h-full w-full object-cover object-left-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
    />
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
      <div>
        <p className="text-lg font-medium leading-tight tracking-tight text-white">
          {project.title}
        </p>
        <p className="mt-0.5 text-sm text-white/70">{project.eyebrow}</p>
      </div>
      <span className="hidden shrink-0 translate-y-2 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-canvas opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:inline-flex">
        View case study <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </div>
  </motion.button>
);

ProjectCard.propTypes = {
  project: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  onOpen: PropTypes.func.isRequired,
};

const ProjectPanel = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex justify-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
      />
      <motion.article
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.5, ease }}
        className="no-scrollbar relative h-full w-full max-w-[640px] overflow-y-auto bg-canvas"
      >
        <div className="sticky top-0 z-10 flex justify-end bg-gradient-to-b from-canvas to-transparent p-4">
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-raised text-ink transition hover:bg-[#3a3a3a]"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 pb-12 sm:px-8">
          <img
            src={project.image}
            alt={project.title}
            className="w-full rounded-[10px] bg-surface"
          />

          <p className="mt-8 text-sm text-muted">{project.eyebrow}</p>
          <h3 className="mt-1 text-2xl font-medium tracking-tight sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-canvas transition hover:bg-white/85"
              >
                Live Demo <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-raised px-4 py-2 text-sm font-medium transition hover:bg-[#3a3a3a]"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
            )}
          </div>

          <hr className="my-8 border-line" />

          <div className="space-y-7 text-[0.95rem] leading-relaxed">
            <section>
              <Label>Problem</Label>
              <p className="mt-2 text-muted">{project.problem}</p>
            </section>
            <section>
              <Label>Solution Approach</Label>
              <p className="mt-2 text-muted">{project.solution}</p>
            </section>
            <section>
              <Label>Architecture Summary</Label>
              <p className="mt-2 text-muted">{project.architecture}</p>
            </section>
            <section>
              <Label>Key Highlights</Label>
              <ul className="mt-2 space-y-1.5 text-muted">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-muted" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
            {project.impact && (
              <section>
                <Label>Impact</Label>
                <p className="mt-2 text-ink">{project.impact}</p>
              </section>
            )}
            <section>
              <Label>Technologies</Label>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-raised px-2.5 py-1 text-xs text-ink/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};

ProjectPanel.propTypes = {
  project: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
};

// Project gallery: large image tiles (Kima-style right column). Clicking a
// tile opens a side panel with the full case study.
const ProjectSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const close = useCallback(() => setOpenIndex(null), []);

  return (
    <section aria-label="Projects" className="lg:p-4">
      <div className="mb-5 lg:mb-4 lg:px-1 lg:pt-1">
        <h2 className="text-lg font-medium tracking-tight">Projects.</h2>
        <p className="mt-2 text-sm text-muted lg:mt-1">
          Detailing the problem statements, architectural solutions, and
          engineering outcomes.
        </p>
      </div>

      <div className="grid gap-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            onOpen={() => setOpenIndex(index)}
          />
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <ProjectPanel project={projects[openIndex]} onClose={close} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectSection;
