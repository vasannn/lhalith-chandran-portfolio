import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, MapPin, Phone } from "lucide-react";
import { contactLinks } from "../data/site";
import { fadeUp, stagger } from "./Section";
import { GraduationCap, Award } from "lucide-react";

function WaferDiagram() {
  return (
    <div className="relative min-h-[320px] overflow-hidden border border-white/10 bg-graphite-900/70 p-5 shadow-glow">
      <div className="absolute inset-0 bg-lab-grid bg-[length:28px_28px]" aria-hidden="true" />
      <div className="relative grid h-full min-h-[280px] place-items-center">
        <div className="relative h-56 w-56 rounded-full border border-cleanroom-blue/60 bg-graphite-950/70">
          <div className="absolute inset-6 rounded-full border border-cleanroom-teal/35" />
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-cleanroom-blue/25" />
          <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-cleanroom-blue/25" />
          {Array.from({ length: 7 }).map((_, index) => (
            <span
              key={index}
              className="absolute h-2 w-2 rounded-full bg-cleanroom-teal shadow-[0_0_18px_rgba(62,207,207,0.55)]"
              style={{
                left: `${24 + ((index * 17) % 54)}%`,
                top: `${18 + ((index * 23) % 58)}%`,
              }}
            />
          ))}
          <div className="absolute -right-6 bottom-8 border border-cleanroom-blue/50 bg-graphite-950 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cleanroom-blue">
            Process Flow
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-10"
    >
      <div className="absolute inset-0 bg-lab-grid bg-[length:34px_34px] opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(77,163,255,0.13),transparent_30%),linear-gradient(180deg,rgba(13,15,18,0.1),#0d0f12_88%)]" />
      <div className="relative mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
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
            className="mt-5 font-display text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl"
          >
            Lhalith Chandran
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-3xl font-display text-xl font-medium leading-8 text-cleanroom-silver sm:text-2xl"
          >
            Chemical Process Engineer · Deep Tech Product Development
          </motion.p>
          <motion.p variants={fadeUp} className="mt-5 max-w-2xl text-base leading-8 text-cleanroom-steel">
            Building Across of semiconductor fabrication, lithium extraction, and additive manufacturing.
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
            <button type="button" onClick={scrollToProjects} className="primary-button">
              View Projects <ArrowDown size={18} />
            </button>
            <a href="/resume.pdf" download className="secondary-button">
              Download Resume <Download size={18} />
            </a>
            <a href={`mailto:${contactLinks.email}`} className="secondary-button">
              Contact <Mail size={18} />
            </a>
          </motion.div>

          <motion.div
              variants={fadeUp}
              className="mt-10 max-w-2xl rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cleanroom-blue/10">
                  <GraduationCap className="h-7 w-7 text-cleanroom-blue" />
                </div>

                <div className="flex-1">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-cleanroom-teal">
                    Education
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    M.S. Chemical Engineering
                  </h3>

                  <p className="mt-1 text-cleanroom-silver">
                    University of California, Berkeley
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <div className="flex items-center gap-2 rounded-full border border-cleanroom-blue/30 bg-cleanroom-blue/10 px-4 py-2">
                      <Award className="h-4 w-4 text-cleanroom-blue" />
                      <span className="text-sm text-white font-medium">
                        GPA 3.883
                      </span>
                    </div>

                    <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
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
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-cleanroom-blue/20 blur-3xl" />

              <img
                src="/images/profile.jpeg"
                alt="Lhalith Chandran"
                className="relative h-[500px] w-[380px] rounded-3xl object-cover border border-white/10 shadow-2xl"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
