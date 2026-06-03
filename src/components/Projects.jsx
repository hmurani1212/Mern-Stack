
import { motion } from "framer-motion";
import { ExternalLink, ChevronRight } from "@/icons";
import { PROJECTS } from "@/data/projects";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Projects"
          title="Selected work & impact"
          description="Production systems built for HR, communication, WhatsApp automation, and eCommerce operations."
        />

        <div className="grid gap-6 md:gap-8">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className="group glass glow-border rounded-3xl overflow-hidden"
            >
              <div className="p-6 md:p-8 lg:p-10">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                  <div>
                    <span className="text-xs font-mono text-indigo-400 mb-2 block">
                      Project {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-gradient-accent transition-all">
                      {project.title}
                    </h3>
                  </div>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-xl glass text-sm text-cyan-400 hover:text-cyan-300 hover:bg-white/10 transition-colors"
                    >
                      Live Demo
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <p className="text-zinc-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-zinc-500"
                    >
                      <ChevronRight className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 transition-all duration-500" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
