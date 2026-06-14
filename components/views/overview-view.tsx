"use client"

import { useMemo } from "react"
import { useSim } from "@/lib/sim-store"
import { TEAMS } from "@/lib/teams"
import { effectiveRating } from "@/lib/predict"
import { getChampionOddsRanking } from "@/lib/champion-odds"
import { MatchCard } from "../match-card"
import { TeamLink } from "../team-link"
import { Activity, TrendingUp, Trophy, Target } from "lucide-react"
import { cn } from "@/lib/utils"

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: typeof Activity
  label: string
  value: string
  sub: string
  accent?: boolean
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
      <div
        className={cn(
          "flex size-11 items-center justify-center rounded-lg",
          accent ? "bg-accent/15 text-accent" : "bg-primary/15 text-primary",
        )}
      >
        <Icon className="size-5" />
      </div>
      <div className="leading-tight">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-mono text-xl font-bold tracking-tight text-foreground">{value}</p>
        <p className="text-[11px] text-muted-foreground">{sub}</p>
      </div>
    </div>
  )
}

export function OverviewView() {
  const { matches, getAdj, getPrediction } = useSim()

  const ranking = useMemo(() => {
    return [...TEAMS]
      .map((t) => ({ team: t, rating: effectiveRating(t, getAdj(t.id)) }))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 8)
  }, [getAdj])

  const todayMatches = matches.slice(0, 6)

  const champOdds = useMemo(() => getChampionOddsRanking(getAdj).slice(0, 6), [getAdj])

  const maxChamp = champOdds[0]?.p ?? 1

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">赛事总览大屏</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          2026 国际足联世界杯 · 实时胜率引擎运行中 · 数据随战术微调动态刷新
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Trophy} label="参赛球队" value="48" sub="12 个小组 · 6 大洲" />
        <StatCard icon={Activity} label="今日对阵" value={`${todayMatches.length} 场`} sub="实时推演中" />
        <StatCard icon={TrendingUp} label="夺冠热门" value={champOdds[0]?.team.name ?? "-"} sub={`${champOdds[0]?.p.toFixed(1)}% 夺冠概率`} accent />
        <StatCard icon={Target} label="模型版本" value="v2.6" sub="神经网络预测引擎" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">今日焦点对阵</h2>
            <span className="font-mono text-xs text-muted-foreground">实时胜率 · LIVE</span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {todayMatches.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-xl border border-border bg-card p-4">
            <h2 className="mb-3 text-lg font-semibold text-foreground">夺冠概率榜</h2>
            <div className="flex flex-col gap-3">
              {champOdds.map((c, i) => (
                <div key={c.team.id} className="flex items-center gap-3">
                  <span className="w-4 font-mono text-xs text-muted-foreground">{i + 1}</span>
                  <TeamLink
                    teamId={c.team.id}
                    showFlag
                    className="min-w-0 flex-1 gap-2 hover:bg-transparent"
                  >
                    <span className="truncate text-sm">{c.team.name}</span>
                  </TeamLink>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-500"
                      style={{ width: `${(c.p / maxChamp) * 100}%` }}
                    />
                  </div>
                  <span className="w-12 text-right font-mono text-xs font-bold tracking-tight text-primary">
                    {c.p.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <h2 className="mb-3 text-lg font-semibold text-foreground">综合战力排行</h2>
            <div className="flex flex-col gap-2">
              {ranking.map((r, i) => (
                <div
                  key={r.team.id}
                  className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-secondary"
                >
                  <span className="w-4 font-mono text-xs text-muted-foreground">{i + 1}</span>
                  <TeamLink
                    teamId={r.team.id}
                    showFlag
                    className="min-w-0 flex-1 gap-2 hover:bg-transparent"
                  >
                    <span className="truncate text-sm">{r.team.name}</span>
                  </TeamLink>
                  <span className="font-mono text-sm font-bold tracking-tight text-foreground">
                    {r.rating.toFixed(1)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
