import { motion } from "framer-motion";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import { contactLinks } from "../data/site";
import { fadeUp, stagger } from "./Section";
import { GraduationCap, Award } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="hero px-5 pb-16 pt-14 sm:px-8 lg:px-10 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-4xl"
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-[0.24em] text-cleanroom-teal"
          >
            Semiconductor/ Advanced Manufacturing / Product Development
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-5 font-display text-5xl font-semibold leading-tight text-ink sm:text-6xl lg:text-7xl"
          >
            Lhalith Chandran
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-3xl font-display text-xl font-medium leading-8 text-cleanroom-silver sm:text-2xl"
          >
            Founding Engineer @ Artefact
          </motion.p>
          <motion.p variants={fadeUp} className="mt-5 max-w-2xl text-base leading-8 text-cleanroom-steel">
            Engineering across semiconductor fabrication, lithium extraction, and additive manufacturing.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-7 grid gap-3 text-sm text-cleanroom-steel sm:grid-cols-2">
            <a className="contact-link" href={`mailto:${contactLinks.email}`}>
              <Mail size={17} /> {contactLinks.email}
            </a>
            <a className="contact-link" href="tel:+15106846208">
              <Phone size={17} /> {contactLinks.phone}
            </a>
            <a className="contact-link" href="https://linkedin.com/in/lhalith" target="_blank" rel="noreferrer">
              <MapPin size={17} /> {contactLinks.linkedin}
            </a>
            <span className="contact-link">
              <MapPin size={17} /> {contactLinks.location}
            </span>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="primary-button">View Projects</a>
            <a href="/resume.pdf" download className="secondary-button">
              Download Resume <Download size={18} />
            </a>
            <a href={`mailto:${contactLinks.email}`} className="secondary-button">
              Contact <Mail size={18} />
            </a>
          </motion.div>

          <motion.div
              variants={fadeUp}
              className="panel mt-8 max-w-2xl p-5 sm:p-6"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cleanroom-blue/10">
                  <GraduationCap className="h-7 w-7 text-cleanroom-blue" />
                </div>

                <div className="flex-1">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-cleanroom-teal">
                    Education
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold text-ink">
                    M.S. Chemical Engineering
                  </h3>

                  <p className="mt-1 text-cleanroom-silver">
                    University of California, Berkeley
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <div className="flex items-center gap-2 rounded-full border border-cleanroom-blue/30 bg-cleanroom-blue/10 px-4 py-2">
                      <Award className="h-4 w-4 text-cleanroom-blue" />
                      <span className="text-sm text-ink font-medium">
                        GPA 3.883
                      </span>
                    </div>

                    <div className="rounded-full border border-line/25 bg-graphite-900 px-4 py-2">
                      <span className="text-sm text-cleanroom-silver">
                        Berkeley, California
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <figure className="portrait-frame">
            <img src="/images/profile.jpeg" alt="Lhalith Chandran" width={792} height={1280} fetchPriority="high" />
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
