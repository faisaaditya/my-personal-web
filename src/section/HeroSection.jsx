import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

import HomeSection from "./HomeSection";
import ImpactSection from "./ImpactSection";
import AboutSection from "./AboutSection";
import ResumeSection from "./ResumeSection";
import ProjectSection from "./ProjectSection";
import ContactSection from "./ContactSection";
import { Divider, Reveal } from "./ui";

// Page shell: on large screens two independently scrolling halves
// (content on the left, project gallery on the right). On small screens
// everything stacks into one column with the gallery after the intro.
const HeroSection = () => {
  const leftRef = useRef(null);
  const { scrollYProgress } = useScroll({ container: leftRef });
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <main className="min-h-screen w-full bg-canvas text-ink lg:grid lg:h-screen lg:grid-cols-2 lg:overflow-hidden">
      <div
        ref={leftRef}
        className="no-scrollbar relative lg:h-screen lg:overflow-y-auto"
      >
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="sticky top-0 z-20 hidden h-[3px] origin-left bg-ink lg:block"
        />

        <div className="mx-auto max-w-[600px] px-5 pb-10 pt-6 sm:px-8 lg:pt-5">
          <HomeSection />

          <div className="mt-12 lg:hidden">
            <ProjectSection />
          </div>

          <Divider />
          <AboutSection />
          <Divider />
          <ImpactSection />
          <Divider />
          <ResumeSection />
          <Divider />
          <ContactSection />

          <Reveal as="footer" className="mt-16 border-t border-line pt-6 text-sm text-muted">
            <p className="text-ink">Learning continuously.</p>
            <p className="mt-1">
              Building robust AI systems & production-ready web applications.
            </p>
            <p className="mt-6">
              © {new Date().getFullYear()} Faisa Aditya Athallah
            </p>
          </Reveal>
        </div>
      </div>

      <div className="no-scrollbar hidden lg:block lg:h-screen lg:overflow-y-auto">
        <ProjectSection />
      </div>
    </main>
  );
};

export default HeroSection;
