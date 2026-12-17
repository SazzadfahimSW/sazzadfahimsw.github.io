import type { FeaturedProject } from "@/data/types";

export function BenchmarkCard({ benchmark }: { benchmark: FeaturedProject["benchmark"] }) {
  const summary = benchmark.rows
    .map((r) => `${r.strategy} ${r.throughput.replace(" /s", " per second")} with ${r.retries} retries`)
    .join(", ");

  const label = benchmark.note ? `${summary}. ${benchmark.note}` : summary;

  return (
    <figure
      aria-label={`${benchmark.title}: ${label}`}
      className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1220] font-mono text-[12.5px] text-slate-300 shadow-[0_24px_60px_-24px_rgb(15_23_42/0.55)] ring-1 ring-white/5"
    >
      <div aria-hidden="true" className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-2 truncate text-[11.5px] text-slate-500">{benchmark.title}</span>
      </div>
      <div className="px-5 py-5">
        <p className="text-slate-500">{benchmark.setup}</p>
        <table className="mt-4 w-full border-collapse text-left">
          <thead>
            <tr className="text-[10.5px] uppercase tracking-wider text-slate-500">
              <th className="pb-2 font-normal">strategy</th>
              <th className="pb-2 text-right font-normal">throughput</th>
              <th className="pb-2 text-right font-normal">retries</th>
            </tr>
          </thead>
          <tbody>
            {benchmark.rows.map((row, i) => (
              <tr key={row.strategy} className="border-t border-white/5">
                <td className={`py-2 ${i === 0 ? "text-emerald-400" : "text-sky-300"}`}>{row.strategy}</td>
                <td className="py-2 text-right tabular-nums text-slate-200">{row.throughput}</td>
                <td className="py-2 text-right tabular-nums text-slate-200">{row.retries}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="mt-4 space-y-1.5 border-t border-white/5 pt-4">
          {benchmark.checks.map((check) => (
            <li key={check}>
              <span className="text-emerald-400">✓</span> {check}
            </li>
          ))}
        </ul>
        {benchmark.note ? (
          <p className="mt-4 border-t border-white/5 pt-4 text-[11.5px] leading-relaxed text-slate-500">
            {benchmark.note}
          </p>
        ) : null}
      </div>
    </figure>
  );
}
