
import { motion } from "framer-motion";
import { MORE_WORK_ITEMS } from "@/data/projects";
import { MoreWorkIcon } from "./SkillIcon";
import SectionHeading from "./SectionHeading";

export default function MoreWork() {
  return (
    <section id="more-work" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Additional Work"
          title="More Client-Based Work"
          description="I have also completed several client-based projects including social media profile management systems, eCommerce solutions, and AI integration in client software. These AI-powered systems help businesses automatically handle customer queries, improve response time, reduce manual workload, and improve customer experience."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {MORE_WORK_ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -6, rotate: i % 2 === 0 ? 1 : -1 }}
              className="glass glow-border rounded-2xl p-6 flex flex-col gap-4 cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center">
                <MoreWorkIcon icon={item.icon} />
              </div>
              <h3 className="font-semibold text-white">{item.title}</h3>
              <div className="h-0.5 w-12 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded group-hover:w-full transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
