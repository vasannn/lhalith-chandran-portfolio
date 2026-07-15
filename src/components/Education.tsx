import { motion } from "framer-motion";
import { education } from "../data/site";
import Section, { fadeUp, stagger } from "./Section";

export default function Education() {
  return (
    <Section
      id="education"
      eyebrow="02 / Education"
      title="Education"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="relative grid gap-5 before:absolute before:left-3 before:top-3 before:hidden before:h-[calc(100%-1.5rem)] before:w-px before:bg-cleanroom-blue/25 md:before:block"
      >
        {education.map((item) => (
          <motion.article
            key={`${item.institution}-${item.dates}`}
            variants={fadeUp}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative border border-white/10 bg-graphite-900/70 p-6 md:ml-10"
          >
            <span className="absolute -left-[2.15rem] top-7 hidden h-3 w-3 bg-cleanroom-blue md:block" />
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-cleanroom-teal">
                  {item.dates}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {item.institution}
                </h3>
                <p className="mt-2 text-cleanroom-silver">{item.degree}</p>
              </div>
              <p className="border border-cleanroom-blue/25 px-3 py-2 font-mono text-xs text-cleanroom-blue">
                {item.meta}
              </p>
            </div>
            <ul className="mt-5 space-y-2 text-sm leading-7 text-cleanroom-steel">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
