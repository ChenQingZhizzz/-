"use client"

import { useSim } from "@/lib/sim-store"
import { teamById } from "@/lib/teams"
import { Slider } from "@/components/ui/slider"
import { DEFAULT_ADJ } from "@/lib/predict"
import { RotateCcw, HeartPulse, Flame, Activity } from "lucide-react"

const FIELDS: {
  key: "injury" | "aggression" | "form"
  label: string
  icon: typeof HeartPulse
  hint: string
}[] = [
  { key: "injury", label: "伤病率", icon: HeartPulse, hint: "越高战力下降越多" },
  { key: "aggression", label: "战术侵略度", icon: Flame, hint: "提升进攻但削弱稳定" },
  { key: "form", label: "核心球员状态", icon: Activity, hint: "50 为基准值" },
]

export function TacticSliders({ teamId, compact }: { teamId: string; compact?: boolean }) {
  const { getAdj, setAdj, resetAdj } = useSim()
  const team = teamById(teamId)
  const adj = getAdj(teamId)
  if (!team) return null

  const isDefault =
    adj.injury === DEFAULT_ADJ.injury && adj.aggression === DEFAULT_ADJ.aggression && adj.form === DEFAULT_ADJ.form

  return (
    <div className="flex flex-col gap-4">
      {!compact && (
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-medium text-foreground">
            <span className="text-lg">{team.flag}</span>
            {team.name} 实时参数
          </span>
          {!isDefault && (
            <button
              onClick={() => resetAdj(teamId)}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="size-3" />
              重置
            </button>
          )}
        </div>
      )}
      {FIELDS.map((f) => {
        const Icon = f.icon
        return (
          <div key={f.key}>
            <div className="mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Icon className="size-3.5" />
                {f.label}
              </span>
              <span className="font-mono text-xs font-bold tracking-tight text-primary">{adj[f.key]}</span>
            </div>
            <Slider
              value={[adj[f.key]]}
              min={0}
              max={100}
              step={1}
              onValueChange={(v) => setAdj(teamId, { [f.key]: (Array.isArray(v) ? v[0] : v) as number })}
            />
            {!compact && <p className="mt-1 text-[10px] text-muted-foreground">{f.hint}</p>}
          </div>
        )
      })}
    </div>
  )
}
