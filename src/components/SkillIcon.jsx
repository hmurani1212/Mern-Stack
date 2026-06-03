import {
  Layers,
  SKILL_ICONS,
  SKILL_ICON_COLORS,
  MORE_WORK_ICONS,
} from "@/icons";

export default function SkillIcon({ icon, className = "w-6 h-6" }) {
  const Icon = SKILL_ICONS[icon] || Layers;
  const color = SKILL_ICON_COLORS[icon] || "#818cf8";

  return (
    <Icon
      className={className}
      style={{ color }}
      aria-hidden="true"
    />
  );
}

export function MoreWorkIcon({ icon, className = "w-7 h-7" }) {
  const Icon = MORE_WORK_ICONS[icon] || Layers;
  return <Icon className={`${className} text-indigo-400`} aria-hidden="true" />;
}
