import { Block, Divider, Reveal } from "./ui";

const focusAreas = [
  {
    title: "Machine Learning",
    description:
      "Developing robust neural recommendation systems, deep sequence models, and predictive algorithms.",
  },
  {
    title: "Fullstack Development",
    description:
      "Architecting scalable web systems, database integrations, and robust API layouts.",
  },
  {
    title: "AI Engineering",
    description:
      "Designing Retrieval-Augmented Generation (RAG) platforms, vector spaces, and LLM implementations.",
  },
];

const AboutSection = () => {
  return (
    <>
      <Block id="about" title="About me.">
        <Reveal className="space-y-4 text-[0.95rem] leading-relaxed text-muted">
          <p className="text-ink">
            Engineering intelligent systems with solid product execution.
          </p>
          <p>
            I am an Informatics graduate from Universitas Amikom Yogyakarta
            specializing in Machine Learning and Fullstack Development. I am
            driven by the challenge of bridging theoretical AI concepts with
            production-ready codebases.
          </p>
          <p>
            My hands-on experience spans building production-scale
            Retrieval-Augmented Generation (RAG) platforms and researching deep
            sequence recommendations using Transformer layers and Graph Neural
            Networks (GNNs).
          </p>
          <p>
            Additionally, my background in visual execution gives me an edge in
            UI/UX collaboration, helping me deliver systems that are both
            architecturally sound and user-focused.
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
