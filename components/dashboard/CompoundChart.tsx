"use client";

import { useEffect, useState } from "react";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { CompoundPoint } from "@/types/dashboard";

interface CompoundChartProps {
  data: CompoundPoint[];
}

export function CompoundChart({ data }: CompoundChartProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-emerald-950">Predikcija aktivnih jedinjenja</h2>
      <p className="mt-1 text-sm text-emerald-900/70">Predvidjena koncentracija (mg/g)</p>
      <div className="mt-4 h-72 w-full">
        {isMounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dbe8dc" />
              <XAxis dataKey="compound" tick={{ fill: "#1f4d3a", fontSize: 12 }} />
              <YAxis tick={{ fill: "#1f4d3a", fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #d5e8da",
                  backgroundColor: "#f5fbf5",
                  color: "#113a2a",
                }}
              />
              <Bar dataKey="concentration" fill="#3f8f5f" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full rounded-2xl bg-emerald-50" />
        )}
      </div>
    </section>
  );
}
