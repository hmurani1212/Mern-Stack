
import { motion } from "framer-motion";
import {
  ArrowRight,
  FileText,
  ChevronDown,
  SiGithub,
  FaLinkedin,
} from "@/icons";
import { SITE, HERO_TECH } from "@/config/site";
import HeroBrandMark from "./HeroBrandMark";

const ORBIT_RADIUS = 200;

function getOrbitPosition(index, total) {
  const angleDeg = (360 / total) * index - 90;
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: Math.cos(rad) * ORBIT_RADIUS,
    y: Math.sin(rad) * ORBIT_RADIUS,
  };
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center section-padding pt-28 md:pt-32"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="order-2 lg:order-1"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-indigo-300 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for opportunities
          </motion.span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-4">
            Hi, I'm{" "}
            <span className="text-gradient-accent">{SITE.name}</span>
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300 font-medium leading-relaxed mb-4">
            Full Stack Developer specializing in MERN, Next.js, scalable
            backend systems, business automation, and real-time communication
            platforms.
          </p>

          <p className="text-base text-zinc-500 leading-relaxed mb-8 max-w-xl">
            I build modern web applications, business automation systems,
            dashboards, communication platforms, and scalable backend services
            using React, Next.js, Node.js, MongoDB, PostgreSQL, Prisma, and
            related technologies.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={SITE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-white font-medium hover:bg-white/10 transition-all"
            >
              <FileText className="w-4 h-4" />
              View CV
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-zinc-300 hover:text-white transition-all"
              aria-label="GitHub profile"
            >
              <SiGithub className="w-5 h-5" />
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-zinc-300 hover:text-white transition-all"
              aria-label="LinkedIn profile"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="order-1 lg:order-2 flex justify-center items-center w-full"
        >
          <div className="relative w-full max-w-[440px] aspect-square mx-auto">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                className="w-[88%] h-[88%] rounded-full border border-indigo-500/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                className="w-[94%] h-[94%] rounded-full border border-dashed border-cyan-500/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              />
            </div>

            {HERO_TECH.map((tech, i) => {
              const { x, y } = getOrbitPosition(i, HERO_TECH.length);

              return (
                <div
                  key={tech}
                  className="absolute left-1/2 top-1/2 z-10"
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  }}
                >
                  <motion.span
                    className="block glass px-3 py-1.5 rounded-full text-xs font-medium text-zinc-200 whitespace-nowrap shadow-lg shadow-indigo-500/10 border border-white/10"
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 3 + i * 0.25,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {tech}
                  </motion.span>
                </div>
              );
            })}

            <div className="absolute left-1/2 top-1/2 z-20 w-[58%] max-w-[240px] -translate-x-1/2 -translate-y-1/2">
              <div className="glow-border rounded-3xl overflow-hidden w-full shadow-2xl shadow-indigo-500/25">
                <HeroBrandMark />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1 },
          y: { duration: 2, repeat: Infinity },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-500 hover:text-zinc-300"
        aria-label="Scroll to about"
      >
        <ChevronDown className="w-6 h-6 opacity-50" />
      </motion.a>
    </section>
  );
}
