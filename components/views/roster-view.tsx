"use client"

import { useMemo, useState } from "react"
import { useSim } from "@/lib/sim-store"
import { TEAMS, teamById } from "@/lib/teams"
import { effectiveRating, DEFAULT_ADJ } from "@/lib/predict"
import { TacticSliders } from "../tactic-sliders"
import { TacticRadar } from "../tactic-radar"
import { TeamLink } from "../team-link"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

function StatBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono font-bold tracking-tight text-foreground">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full bg-primary" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

export function RosterView() {
  const { getAdj, openTeamProfile } = useSim()
  const [selectedId, setSelectedId] = useState("arg")
  const [q, setQ] = useState("")

  const team = teamById(selectedId)!
  const adj = getAdj(selectedId)
  const rating = effectiveRating(team, adj)
  const baseRating = effectiveRating(team, DEFAULT_ADJ)
  const delta = rating - baseRating

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    return TEAMS.filter((t) => !query || t.name.toLowerCase().includes(query) || t.code.toLowerCase().includes(query))
  }, [q])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">球队阵容与战术微调</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          调整任意球队的伤病、侵略度与状态参数，全站胜率预测将实时联动刷新
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[18rem_1fr]">
        {/* team list */}
        <div className="flex flex-col gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="筛选球队..." className="pl-9" />
          </div>
          <div className="flex max-h-[70vh] flex-col gap-1 overflow-y-auto rounded-xl border border-border bg-card p-2">
            {filtered.map((t) => {
              const active = t.id === selectedId
              const tuned = getAdj(t.id) !== DEFAULT_ADJ && JSON.stringify(getAdj(t.id)) !== JSON.stringify(DEFAULT_ADJ)
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setSelectedId(t.id)
                    openTeamProfile(t.id)
                  }}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                    active ? "bg-primary/15 text-foreground ring-1 ring-primary/40" : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  <span className="text-lg">{t.flag}</span>
                  <span className="flex-1 truncate">{t.name}</span>
                  {tuned && <span className="size-1.5 rounded-full bg-primary" />}
                  <span className="font-mono text-[10px] text-muted-foreground">{t.group}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* detail */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card p-5">
            <TeamLink
              teamId={selectedId}
              showFlag
              flagClassName="text-5xl leading-none"
              className="gap-0 hover:bg-transparent"
            >
              <span className="sr-only">{team.name}</span>
            </TeamLink>
            <div>
              <h2 className="text-xl font-bold text-foreground">
                <TeamLink teamId={selectedId} className="text-xl font-bold hover:underline">
                  {team.name}
                </TeamLink>
              </h2>
              <p className="font-mono text-xs text-muted-foreground">
                {team.group} 组 · {team.confederation} · 阵型 {team.formation}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{team.style}</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-xs text-muted-foreground">综合战力</p>
              <p className="font-mono text-3xl font-bold tracking-tight text-primary">{rating.toFixed(1)}</p>
              <p className={cn("font-mono text-xs", delta >= 0 ? "text-primary" : "text-accent")}>
                {delta >= 0 ? "+" : ""}
                {delta.toFixed(1)} 微调
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-4 text-sm font-semibold text-foreground">核心战力指标</h3>
              <div className="flex flex-col gap-4">
                <StatBar label="进攻核心指数" value={team.attack} />
                <StatBar label="防守稳固度" value={team.defense} />
                <StatBar label="中场控制力" value={team.midfield} />
              </div>
              <div className="mt-6">
                <TacticRadar home={team} />
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-4 text-sm font-semibold text-foreground">实时战术微调</h3>
              <TacticSliders teamId={selectedId} />
              <p className="mt-6 rounded-lg bg-secondary/50 p-3 text-[11px] leading-relaxed text-muted-foreground">
                提示：拖动滑块即时改变该队综合战力，所有涉及此球队的对阵卡片与淘汰赛推演都会同步更新胜率。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
