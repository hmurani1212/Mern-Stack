import { Code2, Braces, Terminal } from "@/icons";

export default function HeroBrandMark() {
  return (
    <div
      className="relative w-full aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-950 via-[#0c0c14] to-cyan-950"
      aria-hidden="true"
    >
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.45),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(34,211,238,0.35),transparent_45%)]" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="absolute top-4 left-4 text-indigo-400/50">
        <Braces className="w-6 h-6" strokeWidth={1.5} />
      </div>
      <div className="absolute bottom-4 right-4 text-cyan-400/50">
        <Terminal className="w-6 h-6" strokeWidth={1.5} />
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
        <div className="relative mb-4">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 blur-2xl opacity-45 scale-125" />
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border border-white/20 bg-gradient-to-br from-indigo-600/90 via-violet-600/90 to-cyan-600/80 flex items-center justify-center shadow-2xl shadow-indigo-500/40">
            <Code2 className="w-12 h-12 sm:w-14 sm:h-14 text-white" strokeWidth={1.25} />
          </div>
        </div>

        <p className="text-sm font-semibold text-zinc-200 tracking-wide text-center">
          Full Stack Developer
        </p>
        <p className="text-xs text-indigo-300/80 mt-1 font-mono tracking-wider">
          MERN · APIs · Automation
        </p>

        <div className="mt-5 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            Building scalable products
          </span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
    </div>
  );
}
