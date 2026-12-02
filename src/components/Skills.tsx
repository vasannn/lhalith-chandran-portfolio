import { motion } from "framer-motion";
import { skillGroups } from "../data/site";
import Section, { fadeUp, stagger } from "./Section";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="03 / Technical Skills"
      title="Technical Skills"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="grid gap-5 lg:grid-cols-2"
      >
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <motion.article
              key={group.title}
              variants={fadeUp}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="panel p-5"
            >
              <div className="flex items-center gap-3 border-b border-line/10 pb-4">
                <span className="grid h-10 w-10 place-items-center border border-cleanroom-blue/35 text-cleanroom-blue">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-ink">{group.title}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <div
                    key={skill}
                    className="tag"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}
