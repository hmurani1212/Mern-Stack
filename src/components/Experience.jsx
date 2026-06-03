
import { motion } from "framer-motion";
import { Briefcase } from "@/icons";
import { EXPERIENCE } from "@/data/experience";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          label="Experience"
          title="Professional journey"
          description="From intern to full-stack developer — building production systems and learning along the way."
        />

        <div className="relative">
          <div
            className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-cyan-500/30 to-transparent"
            aria-hidden="true"
          />

          {EXPERIENCE.map((job, index) => (
            <motion.article
              key={job.id}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-16 md:pl-20 pb-12 last:pb-0"
            >
              <div className="absolute left-3 md:left-5 top-1 w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/40 ring-4 ring-[#050508]">
                <Briefcase className="w-3 h-3 text-white" />
              </div>

              <div className="glass glow-border rounded-3xl p-6 md:p-8 hover:border-indigo-500/30 transition-colors">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-white">{job.company}</h3>
                  <span className="text-sm font-mono text-indigo-400 px-3 py-1 rounded-full glass">
                    {job.duration}
                  </span>
                </div>
                <p className="text-cyan-400/90 font-medium mb-3">{job.role}</p>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                  {job.description}
                </p>
                <ul className="space-y-2">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="text-sm text-zinc-500 flex items-start gap-2"
                    >
                      <span className="text-indigo-500 mt-1">▹</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
