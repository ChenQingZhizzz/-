"use client"

import { useMemo, useState } from "react"
import { useSim } from "@/lib/sim-store"
import { GROUPS, teamsByGroup } from "@/lib/teams"
import { STAGE_LABELS, STAGE_DATES, effectiveRating } from "@/lib/predict"
import type { Stage } from "@/lib/types"
import { MatchCard } from "../match-card"
import { TeamLink } from "../team-link"
import { cn } from "@/lib/utils"
import { CalendarDays } from "lucide-react"

const STAGES: Stage[] = ["group", "r32", "r16", "qf", "sf", "final"]

export function ScheduleView() {
  const { matches, getAdj, bracketGenerated } = useSim()
  const [stage, setStage] = useState<Stage>("group")
  const [group, setGroup] = useState("A")

  const groupMatches = useMemo(
    () => matches.filter((m) => m.group === group),
    [matches, group],
  )

  const standings = useMemo(() => {
    return teamsByGroup(group)
      .map((t) => ({ team: t, rating: effectiveRating(t, getAdj(t.id)) }))
      .sort((a, b) => b.rating - a.rating)
  }, [group, getAdj])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">完整赛程与小组赛</h1>
        <p className="mt-1 text-sm text-muted-foreground">A-L 共 12 个小组 · 48 支球队 · 切换阶段查看完整赛程</p>
      </div>

      {/* Stage tabs */}
      <div className="flex flex-wrap gap-2">
        {STAGES.map((s) => {
          const active = stage === s
          return (
            <button
              key={s}
              onClick={() => setStage(s)}
              className={cn(
                "flex flex-col items-start rounded-lg border px-4 py-2.5 text-left transition-colors",
                active
                  ? "border-primary/50 bg-primary/15 text-foreground"
                  : "border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <span className="text-sm font-semibold">{STAGE_LABELS[s]}</span>
              <span className="font-mono text-[10px] text-muted-foreground">{STAGE_DATES[s]}</span>
            </button>
          )
        })}
      </div>

      {stage === "group" ? (
        <>
          {/* Group selector */}
          <div className="flex flex-wrap gap-2">
            {GROUPS.map((g) => (
              <button
                key={g}
                onClick={() => setGroup(g)}
                className={cn(
                  "flex size-10 items-center justify-center rounded-lg border font-mono text-sm font-bold transition-colors",
                  group === g
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <h2 className="mb-3 text-lg font-semibold text-foreground">{group} 组 · 全部对阵</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {groupMatches.map((m) => (
                  <MatchCard key={m.id} match={m} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-3 text-lg font-semibold text-foreground">{group} 组 · 预测积分排名</h2>
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="grid grid-cols-[2rem_1fr_4rem] gap-2 border-b border-border bg-secondary/50 px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
                  <span>#</span>
                  <span>球队</span>
                  <span className="text-right">战力</span>
                </div>
                {standings.map((s, i) => (
                  <div
                    key={s.team.id}
                    className={cn(
                      "grid grid-cols-[2rem_1fr_4rem] items-center gap-2 px-4 py-3",
                      i < 2 && "bg-primary/5",
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-xs font-bold",
                        i < 2 ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      {i + 1}
                    </span>
                    <TeamLink
                      teamId={s.team.id}
                      showFlag
                      flagClassName="text-base"
                      className="gap-2 hover:bg-transparent"
                    >
                      <span className="text-sm">{s.team.name}</span>
                    </TeamLink>
                    <span className="text-right font-mono text-sm font-bold tracking-tight text-foreground">
                      {s.rating.toFixed(1)}
                    </span>
                  </div>
                ))}
                <p className="border-t border-border px-4 py-2.5 text-[10px] text-muted-foreground">
                  前两名（高亮）模型预测出线
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-20 text-center">
          <CalendarDays className="mb-4 size-10 text-muted-foreground" />
          <h3 className="text-lg font-semibold text-foreground">{STAGE_LABELS[stage]}对阵尚未生成</h3>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            {bracketGenerated
              ? "请前往「淘汰赛沙盘推演」查看完整的可视化晋级树状图。"
              : "点击左下角「全赛事一键推演」，基于当前概率模型自动模拟生成淘汰赛对阵。"}
          </p>
        </div>
      )}
    </div>
  )
}
