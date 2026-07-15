import { motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { contactLinks, quickContacts } from "../data/site";
import Section, { fadeUp } from "./Section";

type FormState = "idle" | "sent";

export default function Contact() {
  const [formState, setFormState] = useState<FormState>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const form = event.currentTarget;

      const formData = new URLSearchParams();

      formData.append(
        "name",
        (form.elements.namedItem("name") as HTMLInputElement).value
      );

      formData.append(
        "email",
        (form.elements.namedItem("email") as HTMLInputElement).value
      );

      formData.append(
        "message",
        (form.elements.namedItem("message") as HTMLTextAreaElement).value
      );

      try {
        const response = await fetch(
          "https://script.google.com/macros/s/AKfycbyEdmIZ5Yc6pGdBssbGVVw92eoYLqooJd3bE0ZQalt77dcQj0S2xtQVre5T5l7Sbw7C/exec",
          {
            method: "POST",
            body: formData,
          }
        );

        const result = await response.json();

        if (result.success) {
          setFormState("sent");
          form.reset();
        } else {
          alert(result.error || "Failed to send message.");
        }
      } catch (error) {
        console.error(error);
        alert("Something went wrong.");
      }
    };

  return (
    <Section
      id="contact"
      eyebrow="08 / Contact"
      title="Start a technical conversation."
      intro="For deep-tech product development, semiconductor process work, or materials systems roles, reach out!."
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={fadeUp}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]"
      >
        <div className="border border-white/10 bg-graphite-900/70 p-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cleanroom-teal">
            Direct Links
          </p>
          <div className="mt-5 grid gap-3">
            {quickContacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <a key={contact.href} href={contact.href} className="contact-link">
                  <Icon size={17} /> {contact.label}
                </a>
              );
            })}
          </div>
          <p className="mt-8 text-sm leading-7 text-cleanroom-steel">
            Location: {contactLinks.location}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 border border-white/10 bg-graphite-900/70 p-6">
          <label className="grid gap-2 text-sm text-cleanroom-steel">
            Name
            <input
              required
              name="name"
              className="form-field"
              autoComplete="name"
              placeholder="Your name"
            />
          </label>
          <label className="grid gap-2 text-sm text-cleanroom-steel">
            Email
            <input
              required
              type="email"
              name="email"
              className="form-field"
              autoComplete="email"
              placeholder="you@example.com"
            />
          </label>
          <label className="grid gap-2 text-sm text-cleanroom-steel">
            Message
            <textarea
              required
              name="message"
              rows={5}
              className="form-field resize-y"
              placeholder="Tell me what you are building."
            />
          </label>
          <button type="submit" className="primary-button justify-center">
            Send Message
          </button>
          <p className="min-h-6 font-mono text-xs uppercase tracking-[0.16em] text-cleanroom-teal" aria-live="polite">
            {formState === "sent" ? "Message sent successfully!" : ""}
          </p>
        </form>
      </motion.div>
    </Section>
  );
}
