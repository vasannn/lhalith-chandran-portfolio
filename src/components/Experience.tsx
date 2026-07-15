import { motion } from "framer-motion";
import { experiences } from "../data/site";
import Section, { fadeUp, stagger } from "./Section";

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="04 / Experience"
      title="Experience and Research"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={stagger}
        className="grid gap-4"
      >
        {experiences.map((item) => (
          <motion.article
            key={`${item.organization}-${item.dates}`}
            variants={fadeUp}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-5 border border-white/10 bg-graphite-900/70 p-5 lg:grid-cols-[0.35fr_0.65fr]"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cleanroom-teal">
                {item.dates}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">{item.role}</h3>
              <p className="mt-2 text-cleanroom-silver">{item.organization}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-cleanroom-steel">
                {item.location}
              </p>
            </div>
            <div className="border-l border-cleanroom-blue/25 pl-5">
              <ul className="space-y-3">
                {item.outcome.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-cleanroom-steel leading-7"
                  >
                    <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-cleanroom-blue" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
