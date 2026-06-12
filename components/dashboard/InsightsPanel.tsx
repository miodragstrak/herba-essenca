import { AlertTriangle, BellRing, Lightbulb } from "lucide-react";

import type { Insight } from "@/types/dashboard";

interface InsightsPanelProps {
  insights: Insight[];
}

const severityStyles: Record<Insight["severity"], string> = {
  high: "border-rose-200 bg-rose-50 text-rose-900",
  medium: "border-amber-200 bg-amber-50 text-amber-900",
  low: "border-emerald-200 bg-emerald-50 text-emerald-900",
};

const severityIcons = {
  high: AlertTriangle,
  medium: BellRing,
  low: Lightbulb,
};

export function InsightsPanel({ insights }: InsightsPanelProps) {
  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-emerald-950">AI preporuke za uzgoj</h2>
      <div className="mt-4 space-y-3">
        {insights.map((insight) => {
          const Icon = severityIcons[insight.severity];

          return (
            <article
              key={insight.title}
              className={`rounded-2xl border p-3 ${severityStyles[insight.severity]}`}
            >
              <p className="inline-flex items-center gap-2 text-sm font-semibold">
                <Icon className="h-4 w-4" />
                {insight.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed">{insight.message}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
