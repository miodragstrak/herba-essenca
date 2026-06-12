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

const MAP_STATUS_STYLES: Record<Parcel["status"], { fill: string; stroke: string }> = {
  optimal: { fill: "rgba(16, 185, 129, 0.38)", stroke: "#047857" },
  watch: { fill: "rgba(245, 158, 11, 0.38)", stroke: "#b45309" },
  stress: { fill: "rgba(244, 63, 94, 0.34)", stroke: "#be123c" },
};

function getProjectedParcels(parcels: Parcel[]) {
  const boundaries = parcels.flatMap((parcel) => parcel.gis.boundary);

  if (boundaries.length === 0) {
    return [];
  }

  const lats = boundaries.map((point) => point.lat);
  const lngs = boundaries.map((point) => point.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const latRange = maxLat - minLat || 1;
  const lngRange = maxLng - minLng || 1;
  const padding = 12;
  const mapSize = 100 - padding * 2;

  return parcels.map((parcel) => {
    const project = (point: { lat: number; lng: number }) => ({
      x: padding + ((point.lng - minLng) / lngRange) * mapSize,
      y: padding + ((maxLat - point.lat) / latRange) * mapSize,
    });

    const boundary = parcel.gis.boundary.map(project);
    const centroid = project(parcel.gis.centroid);

    return {
      parcel,
      centroid,
      points: boundary.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" "),
    };
  });
}

export function ParcelMap({ parcels }: ParcelMapProps) {
  const [selectedParcelId, setSelectedParcelId] = useState(parcels[0]?.id);

  const selectedParcel = useMemo(
    () => parcels.find((parcel) => parcel.id === selectedParcelId) ?? parcels[0],
    [parcels, selectedParcelId],
  );
  const projectedParcels = useMemo(() => getProjectedParcels(parcels), [parcels]);

  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-emerald-950">Interaktivna mapa parcela</h2>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
          Simulirani GIS prikaz
        </span>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="relative min-h-80 overflow-hidden rounded-2xl border border-emerald-100 bg-[#e8f2df] shadow-inner">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(20,51,39,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(20,51,39,0.06)_1px,transparent_1px)] bg-[size:22px_22px]" />
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label="Simulirana GIS mapa parcela"
          >
            <path
              d="M-5 77 C18 69 27 79 45 69 S74 55 106 63"
              fill="none"
              stroke="#9bd6d0"
              strokeLinecap="round"
              strokeWidth="7"
            />
            <path
              d="M2 28 C21 34 31 24 46 30 S73 43 101 36"
              fill="none"
              stroke="#f8faf6"
              strokeDasharray="3 2"
              strokeLinecap="round"
              strokeWidth="2"
            />
            <path
              d="M17 -2 C20 17 15 31 24 47 S43 75 39 104"
              fill="none"
              stroke="#f8faf6"
              strokeDasharray="3 2"
              strokeLinecap="round"
              strokeWidth="2"
            />
            <path
              d="M68 -3 C64 18 70 31 65 49 S57 73 66 103"
              fill="none"
              stroke="#d7c7a0"
              strokeLinecap="round"
              strokeWidth="1.4"
            />

            {projectedParcels.map(({ parcel, points, centroid }) => {
              const isActive = parcel.id === selectedParcel?.id;
              const mapStyle = MAP_STATUS_STYLES[parcel.status];

              return (
                <g
                  key={parcel.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${parcel.id}, ${parcel.name}`}
                  onClick={() => setSelectedParcelId(parcel.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      setSelectedParcelId(parcel.id);
                    }
                  }}
                  className="cursor-pointer outline-none transition-opacity hover:opacity-90"
                >
                  <polygon
                    points={points}
                    fill={mapStyle.fill}
                    stroke={isActive ? "#064e3b" : mapStyle.stroke}
                    strokeLinejoin="round"
                    strokeWidth={isActive ? 1.7 : 0.9}
                  />
                  <circle
                    cx={centroid.x}
                    cy={centroid.y}
                    r={isActive ? 2.4 : 1.7}
                    fill={isActive ? "#064e3b" : mapStyle.stroke}
                    stroke="#ffffff"
                    strokeWidth="0.7"
                  />
                  <text
                    x={centroid.x}
                    y={centroid.y - 4}
                    fill="#143327"
                    fontSize="3"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {parcel.id.replace("Parcel ", "P-")}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="absolute left-3 top-3 rounded-xl border border-white/70 bg-white/80 px-3 py-2 text-xs font-medium text-emerald-950 shadow-sm backdrop-blur-sm">
            GIS slojevi: NDVI / vlaga / nagib
          </div>
          <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-xl border border-white/70 bg-white/80 px-3 py-2 text-[11px] text-emerald-950 shadow-sm backdrop-blur-sm">
            <span className="h-1 w-12 rounded-full bg-emerald-950" />
            100 m
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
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
