import PropTypes from "prop-types";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

// Fade + blur-in reveal, used for every block on the page.
export const Reveal = ({ children, delay = 0, className = "", as = "div", ...rest }) => {
  const Component = motion[as];
  return (
    <Component
      className={className}
      {...rest}
      initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </Component>
  );
};

Reveal.propTypes = {
  children: PropTypes.node,
  delay: PropTypes.number,
  className: PropTypes.string,
  as: PropTypes.string,
};

export const SectionTitle = ({ children }) => (
  <h2 className="text-lg font-medium tracking-tight text-ink">{children}</h2>
);

SectionTitle.propTypes = { children: PropTypes.node };

export const Divider = () => <hr className="my-12 border-line" />;

export const Dot = () => (
  <span aria-hidden className="mx-2 inline-block h-[3px] w-[3px] shrink-0 self-center rounded-full bg-muted/60" />
);

// Generic page block: title + content with consistent spacing.
export const Block = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-8">
    <Reveal>
      <SectionTitle>{title}</SectionTitle>
    </Reveal>
    <div className="mt-6">{children}</div>
  </section>
);

Block.propTypes = {
  id: PropTypes.string,
  title: PropTypes.node,
  children: PropTypes.node,
};
