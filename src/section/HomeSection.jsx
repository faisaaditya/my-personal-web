import { ArrowDownToLine, Github, Globe2, MapPin } from "lucide-react";
import profileImage from "../assets/images/fotoProfile.jpg";
import { Divider, Dot, Reveal } from "./ui";

const marqueeSkills = [
  "PyTorch",
  "SASRec",
  "GNN",
  "Contrastive Learning",
  "NDCG@10",
  "pytest",
  "SciPy",
  "TensorFlow",
  "RAG",
  "pgvector",
  "Gemini API",
  "Next.js",
];

const scrollToContact = () => {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
};

const HomeSection = () => {
  return (
    <section id="home">
      <Reveal className="flex items-center gap-3">
        <img
          src={profileImage}
          alt="Faisa Aditya Athallah"
          className="h-12 w-12 rounded-[10px] object-cover"
        />
        <div>
          <h1 className="text-xl font-medium leading-tight tracking-tight">
            Faisa Aditya Athallah
          </h1>
          <p className="text-sm text-muted">
            Machine Learning Engineer · Recommender Systems
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08} className="mt-8">
        <p className="text-[1.375rem] font-medium leading-snug tracking-tight sm:text-2xl">
          Building recommender systems{" "}
          <span className="text-muted">that are tested and reproducible.</span>
        </p>
      </Reveal>

      <Reveal delay={0.14} className="mt-5">
        <p className="text-[0.95rem] leading-relaxed text-muted">
          Machine Learning Engineer focused on{" "}
          <span className="text-ink">recommender systems</span>. I rebuilt my
          thesis model, a{" "}
          <span className="text-ink">SASRec + GNN contrastive sequential recommender</span>,
          as a tested, reproducible PyTorch package with multi-seed
          experiments, baselines, ablations and statistical tests. I also
          build <span className="text-ink">RAG apps</span>.
        </p>
      </Reveal>

      <Reveal delay={0.2} className="mt-6 flex flex-wrap items-center gap-y-2 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" />
          </span>
          Available for work.
        </span>
        <Dot />
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" /> Sleman, DI Yogyakarta
        </span>
        <Dot />
        <span className="inline-flex items-center gap-1">
          <Globe2 className="h-3.5 w-3.5" /> Indonesian / English
        </span>
      </Reveal>

      <Reveal delay={0.26} className="mt-7 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={scrollToContact}
          className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-canvas transition hover:bg-white/85 active:scale-[0.98]"
        >
          Get in touch
        </button>
        <a
          href="/projects/CV-FaisaAditya.pdf"
          download="CV-FaisaAditya.pdf"
          className="inline-flex items-center gap-1.5 rounded-full bg-raised px-4 py-2 text-sm font-medium text-ink transition hover:bg-[#3a3a3a] active:scale-[0.98]"
        >
          <ArrowDownToLine className="h-4 w-4" /> Download CV
        </a>
        <a
          href="https://github.com/Faisaaditya"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-raised px-4 py-2 text-sm font-medium text-ink transition hover:bg-[#3a3a3a] active:scale-[0.98]"
        >
          <Github className="h-4 w-4" /> GitHub
        </a>
      </Reveal>

      <Divider />

      <Reveal className="mask-fade-x overflow-hidden" aria-label="Skills">
        <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
          {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              aria-hidden={i >= marqueeSkills.length}
              className="whitespace-nowrap text-2xl font-semibold tracking-tighter text-muted/70"
            >
              {skill}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
};

export default HomeSection;
