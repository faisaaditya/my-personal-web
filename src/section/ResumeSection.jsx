import PropTypes from "prop-types";
import { ArrowDownToLine } from "lucide-react";
import { Block, Divider, Dot, Reveal } from "./ui";

const experience = [
  {
    role: "Freelance Graphic Designer",
    period: "2023 – Present",
    description:
      "Delivered layouts, typography and vector assets from concept to production-ready handoff.",
  },
];

const education = {
  school: "Universitas Amikom Yogyakarta",
  degree: "Bachelor of Informatics (S.Kom)",
  period: "Sep 2022 – Jun 2026",
  gpa: "GPA 3.19 / 4.00",
  thesis:
    "Thesis: Dual-view contrastive learning for sequential recommendation (SASRec + GNN).",
  focus:
    "Focus: Artificial Intelligence, Machine Learning, Data Mining, Software Engineering.",
};

const skillsGroups = [
  {
    title: "Machine Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "Deep Learning",
      "Recommender Systems",
      "Sequential Recommendation",
      "Transformers (SASRec)",
      "Graph Neural Networks (GNN)",
      "Contrastive Learning",
    ],
  },
  {
    title: "Evaluation",
    items: [
      "Offline evaluation",
      "NDCG@10",
      "Baselines",
      "Ablation studies",
      "Multi-seed experiments",
      "Wilcoxon test",
      "Holm correction",
      "SciPy",
    ],
  },
  {
    title: "ML Engineering",
    items: [
      "Python",
      "pytest",
      "Test-driven development",
      "Golden-file tests",
      "Reproducible experiments",
      "Git",
      "GitHub",
    ],
  },
  {
    title: "LLM and Retrieval",
    items: ["RAG", "Embeddings", "pgvector", "Gemini API"],
  },
  {
    title: "Data and Web",
    items: [
      "SQL",
      "PostgreSQL",
      "Supabase",
      "TypeScript",
      "Next.js",
      "React",
      "REST API",
      "Vercel",
    ],
  },
];

const leadership = [
  {
    role: "Vice Chairman",
    org: "Independence Day Committee",
    detail: "80th & 81st Indonesian Independence Day Celebration",
  },
];

const languages = [
  { name: "Indonesian", level: "Native" },
  { name: "English", level: "Intermediate" },
];

const Meta = ({ children }) => (
  <span className="text-sm text-muted">{children}</span>
);

Meta.propTypes = { children: PropTypes.node };

const ResumeSection = () => {
  return (
    <div id="resume" className="scroll-mt-8">
      <Block title="Experience.">
        <Reveal>
          <p className="mb-6 text-[0.95rem] leading-relaxed text-muted">
            Alongside machine learning, I work as a freelance graphic designer.
          </p>
        </Reveal>
        <div className="space-y-6">
          {experience.map((job) => (
            <Reveal key={job.role}>
              <p className="flex flex-wrap items-center">
                <span className="font-medium">{job.role}</span>
                <Dot />
                <Meta>{job.period}</Meta>
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {job.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Block>

      <Divider />

      <Block title="Education.">
        <Reveal>
          <p className="flex flex-wrap items-center">
            <span className="font-medium">{education.school}</span>
            <Dot />
            <Meta>{education.period}</Meta>
          </p>
          <p className="mt-1 text-sm text-muted">
            {education.degree}, {education.gpa}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {education.thesis} {education.focus}
          </p>
        </Reveal>
      </Block>

      <Divider />

      <Block title="Stack.">
        <ol className="space-y-6">
          {skillsGroups.map((group, i) => (
            <Reveal as="li" key={group.title} delay={i * 0.06} className="flex gap-3">
              <span className="w-5 shrink-0 font-medium">{i + 1}.</span>
              <div>
                <h3 className="font-medium">{group.title}</h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-raised px-2.5 py-1 text-xs text-ink/90 transition hover:bg-[#3a3a3a]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Block>

      <Divider />

      <Block title="Leadership.">
        {leadership.map((item) => (
          <Reveal key={item.role}>
            <p className="flex flex-wrap items-center">
              <span className="font-medium">{item.role}</span>
              <Dot />
              <Meta>{item.org}</Meta>
            </p>
            <p className="mt-1.5 text-sm text-muted">{item.detail}</p>
          </Reveal>
        ))}
      </Block>

      <Divider />

      <Block title="Languages.">
        <ul className="space-y-2.5">
          {languages.map((lang) => (
            <Reveal as="li" key={lang.name} className="flex items-center">
              <span className="font-medium">{lang.name}</span>
              <Dot />
              <Meta>{lang.level}</Meta>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-8">
          <a
            href="/projects/CV-FaisaAditya.pdf"
            download="CV-FaisaAditya.pdf"
            className="inline-flex items-center gap-1.5 rounded-full bg-raised px-4 py-2 text-sm font-medium transition hover:bg-[#3a3a3a]"
          >
            <ArrowDownToLine className="h-4 w-4" /> Download full CV
          </a>
        </Reveal>
      </Block>
    </div>
  );
};

export default ResumeSection;
