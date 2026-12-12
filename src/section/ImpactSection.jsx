import { Block, Reveal } from "./ui";

const metrics = [
  {
    metric: "6 silent bugs",
    title: "Fixed test-first",
    description:
      "Found in my thesis model (v1) and fixed in SimDCL v2, each with a test written before the fix.",
  },
  {
    metric: "380 tests",
    title: "Plus golden files",
    description:
      "Golden files cover every main variant of the model, so behaviour changes are caught.",
  },
  {
    metric: "3 datasets × 3 seeds",
    title: "One pipeline",
    description:
      "All variants and baselines rerun on MovieLens-1M, Steam and LFM-1b, with config, seed, commit and environment recorded per run.",
  },
  {
    metric: "−7.9% NDCG@10",
    title: "An honest result",
    description:
      "The thesis gain did not reproduce: the dual-view model scored 7.9% (LFM-1b) and 5.1% (MovieLens-1M) lower than its Transformer branch and tied on Steam.",
  },
];

const ImpactSection = () => {
  return (
    <Block id="impact" title="Highlights.">
      <Reveal>
        <p className="text-[0.95rem] leading-relaxed text-muted">
          Numbers from SimDCL v2, the reproducible re-examination of my thesis
          model.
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
