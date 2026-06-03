/**
 * Run: npm run verify:icons
 * Fails if any registry icon is missing from its package.
 */
import * as si from "react-icons/si";
import * as fa6 from "react-icons/fa6";
import * as lucide from "lucide-react";

const SI = [
  "SiHtml5",
  "SiCss",
  "SiTailwindcss",
  "SiJavascript",
  "SiReact",
  "SiNextdotjs",
  "SiNodedotjs",
  "SiExpress",
  "SiRedis",
  "SiMongodb",
  "SiPostgresql",
  "SiPrisma",
  "SiElectron",
  "SiShopify",
  "SiWhatsapp",
  "SiGithub",
];

const FA6 = ["FaLinkedin"];

const LUCIDE = [
  "Globe",
  "Boxes",
  "MessageSquare",
  "Database",
  "Brain",
  "GitBranch",
  "Layers",
  "Server",
  "ArrowRight",
  "FileText",
  "ChevronDown",
  "Menu",
  "X",
  "ExternalLink",
  "ChevronRight",
  "Briefcase",
  "Download",
  "Eye",
  "Mail",
  "Send",
  "Radio",
  "MessageCircle",
  "ShoppingBag",
  "Sparkles",
  "Monitor",
];

function check(pack, names, label) {
  const missing = names.filter((n) => !(n in pack));
  if (missing.length) {
    console.error(`[${label}] Missing: ${missing.join(", ")}`);
    return false;
  }
  return true;
}

const ok =
  check(si, SI, "react-icons/si") &&
  check(fa6, FA6, "react-icons/fa6") &&
  check(lucide, LUCIDE, "lucide-react");

if (ok) {
  console.log("All portfolio icons verified.");
} else {
  process.exit(1);
}
