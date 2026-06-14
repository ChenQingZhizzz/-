"use client"

import { useMemo } from "react"
import { useSim } from "@/lib/sim-store"
import { buildBracket, type BracketMatch, type BracketTeam } from "@/lib/bracket"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Zap, Trophy, GitBranch } from "lucide-react"

function TeamRow({
  bt,
  isWinner,
  prob,
}: {
  bt?: BracketTeam
  isWinner: boolean
  prob?: number
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 px-2.5 py-1.5 text-xs",
        isWinner ? "bg-primary/10" : "opacity-70",
      )}
    >
      <span className="text-sm">{bt?.team.flag ?? "·"}</span>
      <span className={cn("flex-1 truncate", isWinner ? "font-semibold text-foreground" : "text-muted-foreground")}>
        {bt?.team.name ?? "待定"}
      </span>
      {prob !== undefined && (
        <span
          className={cn(
            "font-mono text-[10px] tracking-tight",
            isWinner ? "text-primary" : "text-muted-foreground",
          )}
        >
          {prob}%
        </span>
      )}
    </div>
  )
}

function MatchBox({ m }: { m: BracketMatch }) {
  const homeWins = m.winner?.team.id === m.home?.team.id
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <TeamRow bt={m.home} isWinner={homeWins} prob={m.homeWin} />
      <div className="h-px bg-border" />
      <TeamRow bt={m.away} isWinner={!homeWins} prob={Math.round((100 - m.homeWin) * 10) / 10} />
    </div>
  )
}

export function KnockoutView() {
  const { getAdj, bracketGenerated, generateBracket, bracketSeed } = useSim()

  const rounds = useMemo(
    () => (bracketGenerated ? buildBracket(getAdj, bracketSeed) : []),
    [bracketGenerated, getAdj, bracketSeed],
  )

  const champion = rounds.find((r) => r.stage === "final")?.matches[0]?.winner

  if (!bracketGenerated) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">淘汰赛沙盘推演</h1>
          <p className="mt-1 text-sm text-muted-foreground">基于当前概率模型，一键模拟生成完整淘汰赛晋级树</p>
        </div>
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-24 text-center">
          <GitBranch className="mb-4 size-12 text-muted-foreground" />
          <h3 className="text-lg font-semibold text-foreground">尚未生成淘汰赛对阵</h3>
          <p className="mt-1 mb-6 max-w-sm text-sm text-muted-foreground">
            系统将取各小组预测出线队伍（前二 + 最佳第三名），按蛇形对阵自动推演至总决赛。
          </p>
          <Button onClick={generateBracket} className="gap-2">
            <Zap className="size-4" />
            全赛事一键推演
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">淘汰赛沙盘推演</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            可视化晋级树状图 · 胜率含点球决胜 · 调整战术后可重新推演
          </p>
        </div>
        <Button onClick={generateBracket} variant="secondary" className="gap-2">
          <Zap className="size-4" />
          重新推演
        </Button>
      </div>

      {champion && (
        <div className="flex items-center gap-4 rounded-xl border border-primary/40 bg-primary/10 p-5">
          <Trophy className="size-8 text-primary" />
          <div>
            <p className="text-xs text-muted-foreground">模型预测冠军</p>
            <p className="flex items-center gap-2 text-2xl font-bold text-foreground">
              <span>{champion.team.flag}</span>
              {champion.team.name}
            </p>
          </div>
          <span className="ml-auto font-mono text-sm text-muted-foreground">
            综合战力 {champion.rating.toFixed(1)}
          </span>
        </div>
      )}

      <div className="overflow-x-auto pb-4">
        <div className="flex min-w-max gap-6">
          {rounds.map((round) => (
            <div key={round.stage} className="flex w-44 shrink-0 flex-col">
              <h3 className="mb-3 text-center text-sm font-semibold text-foreground">{round.label}</h3>
              <div
                className="flex flex-1 flex-col justify-around gap-3"
              >
                {round.matches.map((m) => (
                  <MatchBox key={m.id} m={m} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
