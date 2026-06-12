import type { ExtractionBatch } from "@/types/dashboard";

interface ExtractionTableProps {
  batches: ExtractionBatch[];
}

export function ExtractionTable({ batches }: ExtractionTableProps) {
  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-emerald-950">Ucinak ekstrakcije</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full divide-y divide-emerald-100 text-sm">
          <thead className="bg-emerald-50 text-left text-xs uppercase tracking-[0.08em] text-emerald-900/70">
            <tr>
              <th className="px-3 py-2">ID serije</th>
              <th className="px-3 py-2">Datum berbe</th>
              <th className="px-3 py-2">Nacin susenja</th>
              <th className="px-3 py-2">Prinos ekstrakcije</th>
              <th className="px-3 py-2">Ocena kvaliteta</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-50">
            {batches.map((batch) => (
              <tr key={batch.batchId} className="text-emerald-950">
                <td className="px-3 py-3 font-semibold">{batch.batchId}</td>
                <td className="px-3 py-3">{batch.harvestDate}</td>
                <td className="px-3 py-3">{batch.dryingMethod}</td>
                <td className="px-3 py-3">{batch.extractionYield}</td>
                <td className="px-3 py-3">
                  <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-800">
                    {batch.qualityScore}/100
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
