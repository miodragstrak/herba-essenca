"use client";

import { useMemo, useState } from "react";

import { MapPin, Sprout } from "lucide-react";

import type { Parcel } from "@/types/dashboard";

interface ParcelMapProps {
  parcels: Parcel[];
}

const STATUS_STYLES: Record<Parcel["status"], string> = {
  optimal: "border-emerald-300 bg-emerald-100 text-emerald-900",
  watch: "border-amber-300 bg-amber-100 text-amber-900",
  stress: "border-rose-300 bg-rose-100 text-rose-900",
};

export function ParcelMap({ parcels }: ParcelMapProps) {
  const [selectedParcelId, setSelectedParcelId] = useState(parcels[0]?.id);

  const selectedParcel = useMemo(
    () => parcels.find((parcel) => parcel.id === selectedParcelId) ?? parcels[0],
    [parcels, selectedParcelId],
  );

  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-emerald-950">Interaktivna mapa parcela</h2>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
          Simulirani GIS prikaz
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {parcels.map((parcel) => {
          const isActive = parcel.id === selectedParcel?.id;

          return (
            <button
              key={parcel.id}
              onClick={() => setSelectedParcelId(parcel.id)}
              className={`min-h-24 rounded-2xl border p-3 text-left transition-all duration-300 ${STATUS_STYLES[parcel.status]} ${
                isActive ? "ring-2 ring-emerald-500/40" : "opacity-90 hover:opacity-100"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold">{parcel.id}</p>
                  <p className="text-[11px] opacity-80">{parcel.name}</p>
                </div>
                <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs">
                  {parcel.healthScore}%
                </span>
              </div>
              <p className="mt-2 text-xs">{parcel.cropStage}</p>
              <p className="mt-1 text-xs opacity-80">{parcel.areaHa.toFixed(1)} ha</p>
            </button>
          );
        })}
      </div>

      {selectedParcel && (
        <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
          <div className="flex flex-wrap items-center gap-4 text-sm text-emerald-950">
            <div className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{selectedParcel.coordinates}</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <Sprout className="h-4 w-4" />
              <span>{selectedParcel.cropStage}</span>
            </div>
            <div>
              Povrsina: <span className="font-semibold">{selectedParcel.areaHa.toFixed(1)} ha</span>
            </div>
            <div>
              Zdravlje: <span className="font-semibold">{selectedParcel.healthScore}%</span>
            </div>
            <div>
              Geohash: <span className="font-semibold">{selectedParcel.gis.geohash}</span>
            </div>
            <div>
              Nadmorska visina: <span className="font-semibold">{selectedParcel.gis.elevationM} m</span>
            </div>
            <div>
              Nagib: <span className="font-semibold">{selectedParcel.gis.slopePct}%</span>
            </div>
            <div>
              Zona zemljista: <span className="font-semibold">{selectedParcel.gis.soilZone}</span>
            </div>
            <div>
              Centar: <span className="font-semibold">{selectedParcel.gis.centroid.lat}, {selectedParcel.gis.centroid.lng}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
