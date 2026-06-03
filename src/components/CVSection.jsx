
import { motion } from "framer-motion";
import { FileText, Download, Eye } from "@/icons";
import { SITE } from "@/config/site";
import SectionHeading from "./SectionHeading";

export default function CVSection() {
  const downloadFilename = "Hassan-Raza-CV.pdf";

  return (
    <section id="cv" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative glass glow-border rounded-3xl p-8 md:p-12 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-transparent to-cyan-600/10 pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex w-16 h-16 rounded-2xl bg-indigo-500/20 items-center justify-center mb-6">
              <FileText className="w-8 h-8 text-indigo-400" />
            </div>

            <SectionHeading
              label="Resume"
              title="Want to know more?"
              description="View my CV to explore my experience, projects, and technical background in detail."
            />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <a
                href={SITE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 w-full sm:w-auto justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold hover:shadow-xl hover:shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
              >
                <Eye className="w-5 h-5" />
                View CV
              </a>
              <a
                href={SITE.cvUrl}
                download={downloadFilename}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 w-full sm:w-auto justify-center px-8 py-4 rounded-xl glass text-white font-semibold hover:bg-white/10 transition-all border border-white/10"
              >
                <Download className="w-5 h-5" />
                Download CV
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
