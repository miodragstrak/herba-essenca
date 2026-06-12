import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

import type { Kpi } from "@/types/dashboard";

interface KpiCardProps {
  kpi: Kpi;
  icon: LucideIcon;
}

export function KpiCard({ kpi, icon: Icon }: KpiCardProps) {
  const isPositive = kpi.direction === "up";

  return (
    <article className="rounded-2xl border border-emerald-100 bg-white/95 p-4 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-3 flex items-center justify-between">
        <div className="rounded-xl bg-emerald-50 p-2 text-emerald-700">
          <Icon className="h-5 w-5" />
        </div>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
            isPositive
              ? "bg-emerald-100 text-emerald-700"
              : "bg-rose-100 text-rose-700"
          }`}
        >
          {isPositive ? (
            <ArrowUpRight className="h-3.5 w-3.5" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5" />
          )}
          {kpi.trend}
        </span>
      </div>
      <p className="text-xs font-medium uppercase tracking-[0.08em] text-emerald-900/65">
        {kpi.label}
      </p>
      <p className="mt-1 text-2xl font-semibold text-emerald-950">{kpi.value}</p>
      <p className="mt-1 text-xs text-emerald-900/65">{kpi.comparison}</p>
    </article>
  );
}
