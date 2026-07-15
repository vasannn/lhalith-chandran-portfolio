import { motion } from "framer-motion";
import { awards } from "../data/site";
import Section, { fadeUp, stagger } from "./Section";

export default function Awards() {
  return (
    <Section
      id="awards"
      eyebrow="07 / Awards & Leadership"
      title="Recognition, leadership, and conferences"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {awards.map((item) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              variants={fadeUp}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="border border-white/10 bg-graphite-900/70 p-5"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center border border-cleanroom-blue/35 text-cleanroom-blue">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                  {item.detail ? <p className="mt-2 text-sm leading-6 text-cleanroom-steel">{item.detail}</p> : null}
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}
