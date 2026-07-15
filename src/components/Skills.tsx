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
              className="border border-white/10 bg-graphite-900/70 p-5"
            >
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <span className="grid h-10 w-10 place-items-center border border-cleanroom-blue/35 text-cleanroom-blue">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
              </div>
              <div className="mt-4 grid overflow-hidden border border-white/10 sm:grid-cols-2">
                {group.skills.map((skill) => (
                  <div
                    key={skill}
                    className="border-b border-r border-white/10 px-4 py-3 text-sm text-cleanroom-steel last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 sm:[&:nth-child(2n)]:border-r-0"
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
