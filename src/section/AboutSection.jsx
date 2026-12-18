import { Block, Divider, Reveal } from "./ui";

const focusAreas = [
  {
    title: "Recommender Systems",
    description:
      "Sequential recommendation with Transformers (SASRec), graph neural networks and contrastive learning.",
  },
  {
    title: "Evaluation",
    description:
      "Offline evaluation with NDCG@10, baselines, ablation studies, multi-seed experiments, Wilcoxon tests and Holm correction.",
  },
  {
    title: "ML Engineering",
    description:
      "Tested Python with pytest, test-driven development and golden-file tests, and experiments that can be reproduced.",
  },
  {
    title: "LLM and Retrieval",
    description:
      "Retrieval-Augmented Generation (RAG) apps with embeddings, pgvector and the Gemini API.",
  },
];

const AboutSection = () => {
  return (
    <>
      <Block id="about" title="About me.">
        <Reveal className="space-y-4 text-[0.95rem] leading-relaxed text-muted">
          <p className="text-ink">
            Recommender systems, built to be tested and reproduced.
          </p>
          <p>
            I am a Machine Learning Engineer focused on recommender systems,
            with a Bachelor of Informatics (S.Kom) from Universitas Amikom
            Yogyakarta. My thesis studied dual-view contrastive learning for
            sequential recommendation (SASRec + GNN).
          </p>
          <p>
            I then rebuilt that thesis model as a tested PyTorch package and
            reran it against its own branches and baselines, with three seeds
            and paired statistical tests. The thesis gain did not reproduce,
            and I report that result as it is.
          </p>
          <p>
            After that, I built a two-stage e-commerce recommender on real store logs:
            rule-based candidates, a LightGBM reranker and a FastAPI service,
            evaluated with a time-based split and leakage tests.
          </p>
          <p>
            I also build RAG apps, such as KnowledgeHub-AI, a multi-tenant
            document Q&amp;A platform. Freelance graphic design work since 2023
            keeps me careful with layout and handoff.
          </p>
        </Reveal>
      </Block>

      <Divider />

      <Block title="Focus.">
        <ol className="space-y-5">
          {focusAreas.map((area, i) => (
            <Reveal as="li" key={area.title} delay={i * 0.06} className="flex gap-3">
              <span className="w-5 shrink-0 font-medium">{i + 1}.</span>
              <div>
                <h3 className="font-medium">{area.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {area.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Block>
    </>
  );
};

export default AboutSection;
