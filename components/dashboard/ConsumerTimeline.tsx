import type { ConsumerTimeline as ConsumerTimelineType } from "@/types/dashboard";

interface ConsumerTimelineProps {
  timeline: ConsumerTimelineType;
}

export function ConsumerTimeline({ timeline }: ConsumerTimelineProps) {
  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-emerald-950">Ukljucenost potrosaca</h2>
      <p className="mt-1 text-sm text-emerald-900/70">{timeline.title}</p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {timeline.stages.map((stage, index) => {
          const isCurrent = stage === timeline.currentStage;
          const isPast =
            timeline.stages.indexOf(timeline.currentStage) > index && !isCurrent;

          return (
            <div key={stage} className="inline-flex items-center gap-2">
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                  isCurrent
                    ? "border-emerald-500 bg-emerald-600 text-white"
                    : isPast
                      ? "border-emerald-200 bg-emerald-100 text-emerald-800"
                      : "border-emerald-100 bg-white text-emerald-900/70"
                }`}
              >
                {stage}
              </span>
              {index < timeline.stages.length - 1 && (
                <span className="text-emerald-300">/</span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
