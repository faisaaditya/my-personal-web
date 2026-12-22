import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";

const projects = [
  {
    title: "SimDCL v2",
    eyebrow: "Reproducible re-examination of a sequential recommender",
    description: "My thesis model (v1), a SASRec + GNN contrastive recommender, rebuilt as a tested PyTorch package and re-tested on MovieLens-1M, Steam and LFM-1b.",
    problem: "My thesis reported that fusing a Transformer view and a session-graph GNN view with contrastive learning improves sequential recommendation. Those numbers came from a research notebook with silent bugs, single runs and baselines trained in a different pipeline.",
    solution: "Rebuilt the notebook as a tested PyTorch package, fixed six silent bugs test-first, then reran all variants and baselines in one pipeline, three seeds each, with paired statistical tests and branch ablations.",
    architecture: "PyTorch package with an experiment runner that records config, seed, commit and environment for every run, and a statistics layer for paired per-user Wilcoxon tests, Holm correction and effect sizes.",
    highlights: [
      "Fixed six silent bugs test-first; added 380 tests and golden files for every main variant",
      "Built an experiment runner that records config, seed, commit and environment; reran all variants and baselines in one pipeline, three seeds each",
      "Added paired per-user Wilcoxon tests, Holm correction, effect sizes and branch ablations",
    ],
    impact: "The thesis gain did not reproduce. The dual-view model scored 7.9% (LFM-1b) and 5.1% (MovieLens-1M) lower NDCG@10 than its Transformer branch and tied on Steam.",
    technologies: [
      "PyTorch",
      "pytest",
      "SciPy",
      "SASRec",
      "GNN",
      "MovieLens-1M",
      "Steam",
      "LFM-1b",
    ],
    image: "/projects/simdcl-v2-preview.png",
    liveUrl: null,
    githubUrl: "https://github.com/faisaaditya/simdcl-v2",
  },
  {
    title: "Two-Stage E-commerce Recommender",
    eyebrow: "Candidate generation and LightGBM reranking on RetailRocket",
    description: "Predicts what a shopper will buy on their next visit from one store's views, add-to-carts and purchases, with a leakage-tested offline evaluation and a FastAPI service.",
    problem: "An online store wants a short list of products each visitor is likely to buy. Most buyers have no earlier visit, and offline numbers are easy to inflate: predicting at the moment of purchase gave Recall@10 0.95, mostly by echoing items viewed in the same session.",
    solution: "Moved the prediction point to the start of the purchase session and scored every model with one time-split harness. The main model is a rule-based candidate list (own add-to-carts and views, then co-visitation, then 7-day popularity); a LightGBM LambdaRank reranker reorders the same 200 candidates for buyers with history.",
    architecture: "Python package with an evaluation harness, candidate sources, point-in-time features and a LambdaRank ranker. FastAPI /recommend runs in Docker Compose, with optional MLflow tracking and ruff plus pytest in CI.",
    highlights: [
      "Built an offline recommender that predicts what a shopper buys on their next visit, from 2.7M view, add-to-cart and purchase events, with a time-based split",
      "Rule-based candidates (recent history, co-visitation, 7-day popularity) lifted Recall@10 from 0.028 (global popularity) to 0.277; a LightGBM LambdaRank reranker added only a small NDCG@10 gain, so it stays optional",
      "Caught a leakage bug: predicting at purchase time gave Recall@10 of 0.95, so I moved the prediction point to the session start and added tests that later events don't change the output",
      "Served with FastAPI and Docker (p95 59–75 ms at 8 concurrent requests); 111 tests, CI with ruff, optional MLflow",
    ],
    impact: "31% of test buyers find a product they went on to buy in their top 10. The LightGBM reranker raised NDCG@10 significantly but not Recall@10, so it failed the success rule set before the test run and stays optional.",
    technologies: [
      "Python",
      "pandas",
      "LightGBM",
      "FastAPI",
      "Docker",
      "MLflow",
      "pytest",
      "RetailRocket",
    ],
    image: "/projects/retail-recsys-preview.png",
    liveUrl: "https://faisaaditya.github.io/retail-two-stage-recsys/demo/",
    githubUrl: "https://github.com/faisaaditya/retail-two-stage-recsys",
  },
  {
    title: "PersonaRec",
    eyebrow: "Two-stage movie recommender for cold-start users",
    description: "Recommends movies to people with no rating history from a ten-item personality quiz, built to test whether personality helps. In a preregistered test, it did not.",
    problem: "New users have no ratings, so a recommender has little to go on. A short personality quiz could fill that gap, but only if real trait scores beat the same scores shuffled across users.",
    solution: "Built a two-stage recommender that takes quiz answers instead of ratings and compared it with a shuffled-trait placebo and a no-personality model, five seeds each. A follow-up tested whether a small local LLM could rerank the top 20 better than the trained ranker.",
    architecture: "Candidates come from popularity, ItemKNN, MiniLM content similarity and a personality kNN, then LightGBM LambdaRank orders them. Models, configuration and code are hashed in a manifest, and test scripts refuse to run if a hash differs.",
    highlights: [
      "Built PersonaRec, a two-stage movie recommender (candidate generators + LightGBM LambdaRank) for cold-start users that uses a personality quiz instead of ratings; every test was preregistered, hash-frozen and run once",
      "Reported two negative findings: personality did not beat a shuffled-trait placebo (NDCG@10 −0.0010 [−0.0057, +0.0037]), and a local LLM reranker (Qwen3.5-2B) made top-10 lists significantly worse than the trained ranker (NDCG@10 −0.0104 [−0.0178, −0.0033], n = 324)",
    ],
    impact: "Personality did not improve recommendations for new users: shuffled trait scores did just as well. The LLM reranker lowered NDCG@10 from 0.0346 to 0.0243.",
    technologies: [
      "Python",
      "LightGBM",
      "PyTorch",
      "MiniLM",
      "Qwen3.5-2B",
      "pytest",
      "Personality 2018",
      "MovieLens 32M",
    ],
    image: "/projects/personarec-preview.png",
    liveUrl: null,
    githubUrl: "https://github.com/faisaaditya/personarec",
  },
  {
    title: "KnowledgeHub-AI",
    eyebrow: "Multi-tenant RAG platform",
    description: "Document Q&A for internal knowledge bases, with tenant isolation. Built and deployed.",
    problem: "Keyword search over internal documents misses context, so people end up scanning documents by hand to find an answer.",
    solution: "A Retrieval-Augmented Generation (RAG) platform: documents are embedded into pgvector, searched per tenant, and answered by Gemini with citations to the source documents.",
    architecture: "Serverless pipeline for PDF parsing, chunking and pgvector embeddings. Tenant-scoped semantic search feeds grounded Gemini answers with citations.",
    highlights: [
      "Built and deployed document Q&A for internal knowledge bases with tenant isolation",
      "Built a serverless pipeline for PDF parsing, chunking and pgvector embeddings",
      "Added tenant-scoped semantic search and grounded Gemini answers with citations",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "pgvector",
      "Gemini API",
    ],
    image: "/projects/knowledgehub-ai-preview.png",
    liveUrl: "https://knowledgehub-ai-mu.vercel.app/",
    githubUrl: "https://github.com/faisaaditya/knowledgehub-ai",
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
                <Label>Result</Label>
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
          Problem, approach and outcome for each project.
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
