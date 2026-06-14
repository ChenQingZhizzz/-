"use client"

import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from "recharts"

export function RadialGauge({
  value,
  color,
  label,
}: {
  value: number
  color: string
  label: string
}) {
  const data = [{ name: label, value }]
  return (
    <div className="relative flex flex-col items-center">
      <ResponsiveContainer width={140} height={140}>
        <RadialBarChart
          innerRadius="72%"
          outerRadius="100%"
          data={data}
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar background={{ fill: "var(--secondary)" }} dataKey="value" cornerRadius={20} fill={color} angleAxisId={0} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-2xl font-bold tracking-tight" style={{ color }}>
          {value.toFixed(1)}%
        </span>
        <span className="text-[10px] text-muted-foreground">{label}</span>
      </div>
    </div>
  )
}
