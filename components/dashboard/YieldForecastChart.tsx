"use client";

import { useEffect, useState } from "react";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { YieldPoint } from "@/types/dashboard";

interface YieldForecastChartProps {
  data: YieldPoint[];
}

export function YieldForecastChart({ data }: YieldForecastChartProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-emerald-950">Prognoza prinosa (tone)</h2>
      <div className="mt-4 h-72 w-full">
        {isMounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dbe8dc" />
              <XAxis dataKey="month" tick={{ fill: "#1f4d3a", fontSize: 12 }} />
              <YAxis tick={{ fill: "#1f4d3a", fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #d5e8da",
                  backgroundColor: "#f5fbf5",
                  color: "#113a2a",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="actualYield"
                name="Stvarni prinos"
                stroke="#2f7d58"
                strokeWidth={3}
                dot={{ r: 4, fill: "#2f7d58" }}
              />
              <Line
                type="monotone"
                dataKey="predictedYield"
                name="Predvidjeni prinos"
                stroke="#8abf66"
                strokeWidth={3}
                strokeDasharray="6 4"
                dot={{ r: 4, fill: "#8abf66" }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full rounded-2xl bg-emerald-50" />
        )}
      </div>
    </section>
  );
}
