import {
  Droplets,
  FlaskConical,
  Leaf,
  ShieldCheck,
  Sprout,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import dashboardData from "@/data/dashboard.json";
import { CompoundChart } from "@/components/dashboard/CompoundChart";
import { ConsumerTimeline } from "@/components/dashboard/ConsumerTimeline";
import { ExtractionTable } from "@/components/dashboard/ExtractionTable";
import { InsightsPanel } from "@/components/dashboard/InsightsPanel";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { ParcelMap } from "@/components/dashboard/ParcelMap";
import { SustainabilityMetrics } from "@/components/dashboard/SustainabilityMetrics";
import { TraceabilityCard } from "@/components/dashboard/TraceabilityCard";
import { YieldForecastChart } from "@/components/dashboard/YieldForecastChart";
import type { DashboardData } from "@/types/dashboard";

const data = dashboardData as DashboardData;

const kpiIcons: Record<string, LucideIcon> = {
  "active-parcels": Sprout,
  "total-area": Leaf,
  "predicted-yield": TrendingUp,
  "predicted-oil-yield": Droplets,
  "active-compound-score": FlaskConical,
  "sustainability-score": ShieldCheck,
};

export default function Home() {
  return (
    <main className="relative mx-auto w-full max-w-375 px-4 pb-12 pt-8 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_at_top,rgba(139,186,111,0.23),rgba(245,248,239,0))]" />

      <header className="animate-fade-in rounded-3xl border border-emerald-200/70 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
        <p className="text-sm uppercase tracking-[0.14em] text-emerald-800/70">
          Platforma Botanicke Inteligencije
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl leading-tight text-emerald-950 sm:text-4xl">
              Kontrolna tabla - Rimska kamilica
            </h1>
            <p className="mt-2 text-sm text-emerald-900/75 sm:text-base">
              AI platforma za uzgoj, ekstrakciju i sledljivost
            </p>
          </div>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-900">
            Izvestajni period: {data.period}
          </span>
        </div>
      </header>

      <section className="mt-6">
        <InsightsPanel insights={data.insights} />
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {data.kpis.map((kpi, index) => {
          const Icon = kpiIcons[kpi.id] ?? Leaf;

          return (
            <div
              key={kpi.id}
              className="animate-rise-up"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <KpiCard kpi={kpi} icon={Icon} />
            </div>
          );
        })}
      </section>

      <section className="mt-6">
        <ParcelMap parcels={data.parcels} />
      </section>

      <section className="mt-6 grid gap-4 xl:grid-cols-2">
        <YieldForecastChart data={data.yieldForecast} />
        <CompoundChart data={data.compoundPrediction} />
      </section>

      <section className="mt-6 grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <ExtractionTable batches={data.extractionBatches} />
        <TraceabilityCard traceability={data.traceability} />
      </section>

      <section className="mt-6 grid gap-4 xl:grid-cols-[1fr_1fr]">
        <ConsumerTimeline timeline={data.consumerTimeline} />
        <SustainabilityMetrics metrics={data.sustainabilityMetrics} />
      </section>
    </main>
  );
}
