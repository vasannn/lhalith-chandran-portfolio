import { motion } from "framer-motion";
import { patents } from "../data/site";
import Section, { fadeUp, stagger } from "./Section";
import { Download } from "lucide-react";

export default function Patents() {
  return (
    <Section
      id="patents"
      eyebrow="06 / Patents & Certifications"
      title="Patents & Certifications"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={stagger}
        className="grid gap-5 md:grid-cols-2"
      >
        {patents.map((item) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              variants={fadeUp}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col border border-white/10 bg-graphite-900/70 p-6"
            >
              <Icon className="text-cleanroom-blue" size={26} />

              <h3 className="mt-5 font-display text-xl font-semibold text-white">
                {item.title}
              </h3>

              {item.detail && (
                <p className="mt-3 flex-1 text-cleanroom-steel">
                  {item.detail}
                </p>
              )}

              {item.pdf && (
                <a
                  href={item.pdf}
                  download
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg border border-cleanroom-blue bg-cleanroom-blue/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-cleanroom-blue transition hover:bg-cleanroom-blue hover:text-white"
                >
                  <Download size={15} />
                  Download Certificate
                </a>
              )}
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}
