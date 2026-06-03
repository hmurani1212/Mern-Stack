
import { motion } from "framer-motion";

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
}) {
  const alignClass =
    align === "left"
      ? "text-left items-start"
      : "text-center items-center mx-auto";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col gap-3 max-w-3xl mb-14 md:mb-16 ${alignClass}`}
    >
      {label && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
          {label}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gradient">
        {title}
      </h2>
      {description && (
        <p className="text-base md:text-lg text-zinc-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
