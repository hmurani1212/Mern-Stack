
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";
import SkillIcon from "./SkillIcon";
import SectionHeading from "./SectionHeading";

function getSkillGridClass(skillCount) {
  if (skillCount <= 4) {
    return "grid-cols-1 sm:grid-cols-2";
  }
  return "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3";
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Skills"
          title="Technologies I work with daily"
          description="A curated stack across frontend, backend, databases, and integrations — built for scalable products."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, catIndex) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: catIndex * 0.08 }}
              className="glass glow-border rounded-3xl p-6 md:p-8 min-w-0"
            >
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded shrink-0" />
                {category.title}
              </h3>
              <ul
                className={`grid ${getSkillGridClass(category.skills.length)} gap-3`}
              >
                {category.skills.map((skill) => (
                  <motion.li
                    key={skill.name}
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 0 24px rgba(99, 102, 241, 0.2)",
                    }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-indigo-500/40 cursor-default min-w-0 w-full"
                  >
                    <SkillIcon
                      icon={skill.icon}
                      className="w-5 h-5 shrink-0"
                    />
                    <span className="text-sm text-zinc-300 font-medium leading-snug break-words min-w-0">
                      {skill.name}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
