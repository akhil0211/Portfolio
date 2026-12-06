"use client";

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { CaseStudy } from "@/data/portfolio";
import { formatNumber } from "@/lib/utils";

/** Bar chart for any `chart` block in the data file (colours inherit from the theme). */
export function PriceChart({ chart }: { chart: NonNullable<CaseStudy["chart"]> }) {
  return (
    <figure className="card mt-10 max-w-3xl p-6 sm:p-8">
      <figcaption className="mb-6">
        <p className="font-display text-lg font-semibold">{chart.title}</p>
        <p className="text-sm text-muted">{chart.caption}</p>
      </figcaption>
      <div className="h-72 w-full text-muted" role="img" aria-label={`${chart.title}: ${chart.data.map((d) => `${d.label} ${chart.unit}${d.value}`).join(", ")}`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chart.data} margin={{ top: 28, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.15} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "currentColor", fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} width={44} tick={{ fill: "currentColor", fontSize: 12 }} tickFormatter={(v) => `${chart.unit}${v}`} />
            <Tooltip
              cursor={{ fill: "currentColor", fillOpacity: 0.06 }}
              content={({ active, payload }) =>
                active && payload?.length ? (
                  <div className="glass rounded-xl px-3 py-2 text-xs text-fg">
                    <p className="font-semibold">{payload[0].payload.label}</p>
                    <p className="text-gold">{chart.unit}{formatNumber(payload[0].value as number)}</p>
                  </div>
                ) : null
              }
            />
            <Bar dataKey="value" radius={[10, 10, 0, 0]} animationDuration={1400} maxBarSize={90}>
              {chart.data.map((_, i) => (
                <Cell key={i} fill={i === chart.data.length - 1 ? "#D4AF37" : "#6366F1"} fillOpacity={i === chart.data.length - 1 ? 1 : 0.85} />
              ))}
              <LabelList dataKey="value" position="top" formatter={(v: number) => `${chart.unit}${v}`} style={{ fill: "currentColor", fontSize: 12, fontWeight: 600 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}
