import { BadgeCheck, FlaskConical, Sprout, TestTube2 } from "lucide-react";

import type { Traceability } from "@/types/dashboard";

interface TraceabilityCardProps {
  traceability: Traceability;
}

export function TraceabilityCard({ traceability }: TraceabilityCardProps) {
  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-emerald-950">Pregled sledljivosti</h2>
      <p className="mt-1 text-sm text-emerald-900/70">Najnovija serija: {traceability.batchId}</p>

      <div className="mt-4 grid gap-4 md:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-3 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4 text-sm text-emerald-950">
          <p className="inline-flex items-center gap-2">
            <Sprout className="h-4 w-4" />
            Datum berbe: <strong>{traceability.harvestDate}</strong>
          </p>
          <p className="inline-flex items-center gap-2">
            <BadgeCheck className="h-4 w-4" />
            Parcela: <strong>{traceability.parcel}</strong>
          </p>
          <p className="inline-flex items-center gap-2">
            <FlaskConical className="h-4 w-4" />
            Datum ekstrakcije: <strong>{traceability.extractionDate}</strong>
          </p>
          <p className="inline-flex items-center gap-2">
            <TestTube2 className="h-4 w-4" />
            Laboratorija: <strong>{traceability.laboratoryStatus}</strong>
          </p>

          <div className="pt-2">
            <p className="text-xs uppercase tracking-[0.08em] text-emerald-900/65">
              Kozmeticki proizvodi koji koriste ovu seriju
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {traceability.products.map((product) => (
                <span
                  key={product}
                  className="rounded-full border border-emerald-200 bg-white px-2 py-1 text-xs"
                >
                  {product}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex min-h-48 items-center justify-center rounded-2xl border border-dashed border-emerald-300 bg-[radial-gradient(circle_at_center,rgba(66,133,95,0.12)_0,rgba(66,133,95,0.02)_70%)] p-4">
          <div className="relative h-36 w-36 rounded-xl border border-emerald-200 bg-white shadow-inner">
            <div className="absolute inset-3 grid grid-cols-6 gap-1 opacity-80">
              {Array.from({ length: 36 }).map((_, i) => (
                <span
                  key={i}
                  className={`rounded-xs ${
                    i % 2 === 0 || i % 5 === 0 ? "bg-emerald-800" : "bg-emerald-100"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
