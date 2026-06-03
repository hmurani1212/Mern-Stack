
import { motion } from "framer-motion";
import { Mail, SiGithub, FaLinkedin } from "@/icons";
import { SITE } from "@/config/site";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass glow-border rounded-3xl p-8 md:p-12 text-center"
        >
          <SectionHeading
            label="Contact"
            title="Let's Build Something Great"
            description="I'm open to full-stack development roles, freelance projects, and business automation solutions."
          />

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 mt-4">
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 w-full sm:w-auto justify-center px-8 py-4 rounded-xl bg-[#0A66C2]/20 text-[#70B5F9] border border-[#0A66C2]/30 font-medium hover:bg-[#0A66C2]/30 transition-colors"
            >
              <FaLinkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 w-full sm:w-auto justify-center px-8 py-4 rounded-xl glass text-zinc-200 font-medium hover:bg-white/10 transition-colors"
            >
              <SiGithub className="w-5 h-5" />
              GitHub
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 w-full sm:w-auto justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-medium hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/25"
            >
              <Mail className="w-5 h-5" />
              Email Me
            </a>
          </div>

          <p className="mt-8 text-sm text-zinc-500">
            <a
              href={`mailto:${SITE.email}`}
              className="text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              {SITE.email}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
