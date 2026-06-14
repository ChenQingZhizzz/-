"use client"

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts"
import type { Team } from "@/lib/types"

export function TacticRadar({
  home,
  away,
}: {
  home: Team
  away?: Team
}) {
  const data = [
    { axis: "高位逼抢", a: home.pressing, b: away?.pressing ?? 0 },
    { axis: "反击速度", a: home.counter, b: away?.counter ?? 0 },
    { axis: "控球倾向", a: home.possession, b: away?.possession ?? 0 },
    { axis: "定位球", a: home.setpiece, b: away?.setpiece ?? 0 },
    { axis: "整体节奏", a: home.pace, b: away?.pace ?? 0 },
  ]

  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke="var(--border)" />
        <PolarAngleAxis
          dataKey="axis"
          tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
        />
        <Radar
          name={home.name}
          dataKey="a"
          stroke="var(--primary)"
          fill="var(--primary)"
          fillOpacity={0.35}
          strokeWidth={2}
        />
        {away && (
          <Radar
            name={away.name}
            dataKey="b"
            stroke="var(--accent)"
            fill="var(--accent)"
            fillOpacity={0.25}
            strokeWidth={2}
          />
        )}
      </RadarChart>
    </ResponsiveContainer>
  )
}
