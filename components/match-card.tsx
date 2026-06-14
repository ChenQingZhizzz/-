"use client"

import { useSim } from "@/lib/sim-store"
import { teamById } from "@/lib/teams"
import type { Match, MatchStatus } from "@/lib/types"
import { WinRateBar } from "./win-rate-bar"
import { TeamLink } from "./team-link"
import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"

const STATUS_STYLE: Record<MatchStatus, string> = {
  未开始: "bg-secondary text-muted-foreground",
  战术推演中: "bg-chart-4/20 text-chart-4 ring-1 ring-chart-4/40",
  模拟完成: "bg-primary/15 text-primary ring-1 ring-primary/40",
}

export function MatchCard({ match }: { match: Match }) {
  const { getPrediction, setOpenMatchId, setOpenTeamId } = useSim()
  const home = teamById(match.homeId)
  const away = teamById(match.awayId)
  if (!home || !away) return null

  const pred = getPrediction(match.homeId, match.awayId)

  return (
    <div className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs tracking-tight text-muted-foreground">{match.label}</span>
        <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", STATUS_STYLE[match.status])}>
          {match.status}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-1 flex-col items-center gap-1.5">
          <TeamLink
            teamId={home.id}
            showFlag
            flagClassName="text-3xl leading-none"
            className="flex-col items-center gap-1.5 hover:bg-transparent"
          >
            <span className="text-center text-sm font-medium">{home.name}</span>
          </TeamLink>
        </div>
        <div className="flex flex-col items-center px-2">
          <span className="font-mono text-xs font-bold tracking-tight text-muted-foreground">VS</span>
          <span className="mt-1 font-mono text-[10px] text-muted-foreground">{match.date}</span>
        </div>
        <div className="flex flex-1 flex-col items-center gap-1.5">
          <TeamLink
            teamId={away.id}
            showFlag
            flagClassName="text-3xl leading-none"
            className="flex-col items-center gap-1.5 hover:bg-transparent"
          >
            <span className="text-center text-sm font-medium">{away.name}</span>
          </TeamLink>
        </div>
      </div>

      <WinRateBar prediction={pred} homeName={home.name} awayName={away.name} />

      <button
        onClick={() => {
          setOpenTeamId(null)
          setOpenMatchId(match.id)
        }}
        className="flex items-center justify-center gap-1 rounded-lg bg-secondary py-2 text-xs font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        深度战术分析
        <ChevronRight className="size-3.5" />
      </button>
    </div>
  )
}
