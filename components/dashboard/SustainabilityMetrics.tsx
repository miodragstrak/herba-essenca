import type { SustainabilityMetric } from "@/types/dashboard";

interface SustainabilityMetricsProps {
  metrics: SustainabilityMetric[];
}

export function SustainabilityMetrics({ metrics }: SustainabilityMetricsProps) {
  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-emerald-950">Metrike odrzivosti</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4"
          >
            <p className="text-sm font-medium text-emerald-900">{metric.label}</p>
            <div className="mt-3 flex items-center gap-4">
              <div
                className="grid h-14 w-14 place-items-center rounded-full"
                style={{
                  background: `conic-gradient(#2f7d58 ${metric.value * 3.6}deg, #d8eadb 0deg)`,
                }}
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-xs font-semibold text-emerald-900">
                  {metric.value}
                </span>
              </div>
              <div className="flex-1">
                <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-100">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-emerald-800">{metric.unit}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
