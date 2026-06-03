
import { motion } from "framer-motion";
import {
  Layers,
  Server,
  Database,
  Radio,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Monitor,
} from "@/icons";
import SectionHeading from "./SectionHeading";

const HIGHLIGHTS = [
  { icon: Layers, label: "MERN Stack development" },
  { icon: Server, label: "Backend APIs" },
  { icon: Database, label: "Database design" },
  { icon: Radio, label: "Real-time systems" },
  { icon: MessageCircle, label: "WhatsApp Business API integrations" },
  { icon: ShoppingBag, label: "Shopify integrations" },
  { icon: Sparkles, label: "AI integration in client software" },
  { icon: Monitor, label: "Desktop applications using Electron.js" },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="About"
          title="Building software that solves real business problems"
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 glass glow-border rounded-3xl p-8 md:p-10"
          >
            <p className="text-lg text-zinc-300 leading-relaxed mb-6">
              I am a Full Stack Developer with hands-on experience in building
              scalable web applications, HR systems, WhatsApp Business API
              platforms, Shopify-integrated order systems, real-time
              communication tools, and AI-powered business automation solutions.
              I enjoy transforming business problems into clean, fast, and
              maintainable software.
            </p>
            <p className="text-zinc-500 leading-relaxed">
              From employee portals and customer messaging platforms to Shopify
              order automation and high-throughput APIs, I focus on reliability,
              performance, and code that teams can extend with confidence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-3"
          >
            {HIGHLIGHTS.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.02, x: 4 }}
                className="flex items-center gap-3 p-4 rounded-2xl glass border border-white/5 hover:border-indigo-500/30 transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-indigo-500/15 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-indigo-400" />
                </div>
                <span className="text-sm font-medium text-zinc-300">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
