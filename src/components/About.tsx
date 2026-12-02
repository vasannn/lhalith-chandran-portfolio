import { motion } from "framer-motion";
import Section, { fadeUp } from "./Section";

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="01 / Profile"
      title="Process engineering translated into product innovation"
      intro="I bring chemical engineering fundamentals into semiconductor and advanced manufacturing, with a product lens for deep-tech systems that need to scale from lab validation to manufacturable workflows."
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={fadeUp}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]"
      >
        <div className="panel p-6">
          <p className="text-lg leading-8 text-cleanroom-silver">
            With an M.S. in Chemical Engineering from UC Berkeley’s Product Development Program, I focused on process engineering and the commercialization of deep-tech innovations.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {["Semiconductor Fabrication", "Lithium Extraction", "Additive Manufacturing"].map(
            (item) => (
              <div key={item} className="panel p-5">
                  <h3 className="font-display text-lg font-semibold text-ink">{item}</h3>
                <div className="mt-6 h-px bg-gradient-to-r from-cleanroom-blue to-transparent" />
              </div>
            ),
          )}
        </div>
      </motion.div>
    </Section>
  );
}
