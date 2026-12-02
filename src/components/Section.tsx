import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function Section({ id, eyebrow, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="content-section scroll-mt-24 px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-10 max-w-3xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeUp}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cleanroom-teal">
            {eyebrow.replace(/^\d+ \/ /, "")}
          </p>
          <h2 id={`${id}-title`} className="mt-3 font-display text-3xl font-semibold text-ink sm:text-5xl">
            {title}
          </h2>
          {intro ? <p className="mt-4 text-base leading-8 text-cleanroom-steel">{intro}</p> : null}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
