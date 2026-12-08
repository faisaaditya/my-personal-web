import { Block, Reveal } from "./ui";

const metrics = [
  {
    metric: "AI Systems",
    title: "Built & Integrated",
    description:
      "Designed recommendation engines, RAG pipelines, and deep learning sequence architectures.",
  },
  {
    metric: "3 Public Datasets",
    title: "Research Validated",
    description:
      "Trained and benchmarked recommendation systems on MovieLens, Steam, and LFM1b datasets.",
  },
  {
    metric: "Production Ready",
    title: "Fullstack AI Deployed",
    description:
      "Built KnowledgeHub-AI with multi-tenancy, serverless vector pipelines, and citation validation.",
  },
  {
    metric: "Transformer + GNN",
    title: "Advanced Recommendation",
    description:
      "Implemented dual-encoder sequence recommendations with contrastive learning paradigms.",
  },
];

const ImpactSection = () => {
  return (
    <Block id="impact" title="Impact.">
      <Reveal>
        <p className="text-[0.95rem] leading-relaxed text-muted">
          Measurable contributions to engineering and research. A snapshot of
          performance metrics, architectural milestones, and scale.
        </p>
      </Reveal>
      <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {metrics.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <p className="text-xl font-medium tracking-tight">{item.metric}</p>
            <p className="mt-0.5 text-sm text-ink/80">{item.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </Reveal>
        ))}
      </div>
    </Block>
  );
};

export default ImpactSection;
