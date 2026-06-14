"use client"

import { useEffect, useMemo } from "react"
import { useSim } from "@/lib/sim-store"
import { teamById } from "@/lib/teams"
import { getChampionProbability } from "@/lib/champion-odds"
import { TacticRadar } from "./tactic-radar"
import { TacticSliders } from "./tactic-sliders"
import { TeamNewsFeed } from "./team-news-feed"
import { TeamJustificationPanel } from "./team-justification-panel"
import { RadialGauge } from "./radial-gauge"
import { X, Users } from "lucide-react"
import { cn } from "@/lib/utils"

function StatBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono font-bold tracking-tight text-foreground">{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full bg-primary" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

export function TeamProfileDrawer() {
  const { openTeamId, setOpenTeamId, getAdj, getPrediction, matches } = useSim()
  const team = openTeamId ? teamById(openTeamId) : undefined
  const adj = openTeamId ? getAdj(openTeamId) : null

  const winProbability = useMemo(
    () => (openTeamId ? getChampionProbability(openTeamId, getAdj) : 0),
    [openTeamId, getAdj],
  )

  const nextMatch = useMemo(() => {
    if (!openTeamId) return undefined
    return matches.find(
      (m) =>
        (m.homeId === openTeamId || m.awayId === openTeamId) &&
        m.status !== "模拟完成",
    )
  }, [openTeamId, matches])

  const nextMatchPred = useMemo(() => {
    if (!nextMatch) return null
    return getPrediction(nextMatch.homeId, nextMatch.awayId)
  }, [nextMatch, getPrediction])

  useEffect(() => {
    if (openTeamId) {
      document.body.style.overflow = "hidden"
    } else if (!openTeamId) {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [openTeamId])

  if (!team || !adj) return null

  const isHome = nextMatch?.homeId === team.id
  const nextWinProb = nextMatchPred
    ? isHome
      ? nextMatchPred.home
      : nextMatchPred.away
    : null

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-background/70 backdrop-blur-sm animate-in fade-in"
        onClick={() => setOpenTeamId(null)}
      />
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-2xl flex-col border-l border-border bg-background shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <Users className="size-5 text-primary" />
            <div>
              <h2 className="text-sm font-semibold text-foreground">球队档案 · Team Profile</h2>
              <p className="font-mono text-[11px] text-muted-foreground">
                {team.group} 组 · {team.confederation} · {team.code}
              </p>
            </div>
          </div>
          <button
            onClick={() => setOpenTeamId(null)}
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="关闭"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <div className="mb-6 flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card p-5">
            <span className="text-5xl leading-none">{team.flag}</span>
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-bold text-foreground">{team.name}</h2>
              <p className="font-mono text-xs text-muted-foreground">
                阵型 {team.formation} · {team.style}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-around gap-2">
              <RadialGauge
                value={winProbability}
                color="var(--primary)"
                label="夺冠概率"
              />
              {nextWinProb !== null && (
                <RadialGauge
                  value={nextWinProb}
                  color="var(--accent)"
                  label="下场胜率"
                />
              )}
            </div>
          </div>

          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatBar label="进攻核心" value={team.attack} />
            <StatBar label="防守稳固" value={team.defense} />
            <StatBar label="中场控制" value={team.midfield} />
          </div>

          <div className="mb-6 flex flex-col gap-6">
            <TeamJustificationPanel
              team={team}
              adj={adj}
              winProbability={winProbability}
            />
            <TeamNewsFeed team={team} />
          </div>

          <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-4 text-sm font-semibold text-foreground">战术五维雷达</h3>
              <TacticRadar home={team} />
            </section>
            <section className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-4 text-sm font-semibold text-foreground">实时参数微调</h3>
              <TacticSliders teamId={team.id} compact />
              <p className="mt-4 rounded-lg bg-secondary/50 p-3 text-[11px] leading-relaxed text-muted-foreground">
                滑块变动将即时反映在上方「实时变量影响」段落与全站胜率预测中。
              </p>
            </section>
          </div>

          {nextMatch && (
            <section className="rounded-xl border border-border bg-card p-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                下一场对阵
              </p>
              <p className="mt-1 text-sm text-foreground">
                {nextMatch.label} · {nextMatch.date}
              </p>
              <p
                className={cn(
                  "mt-2 font-mono text-lg font-bold tracking-tight",
                  nextWinProb !== null && nextWinProb >= 50 ? "text-primary" : "text-accent",
                )}
              >
                {nextWinProb !== null ? `${nextWinProb.toFixed(1)}% 胜率预期` : "—"}
              </p>
            </section>
          )}
        </div>
      </div>
    </>
  )
}
