"use client"

import { useMemo } from "react"
import type { Team, TeamAdjustment } from "@/lib/types"
import { generateTeamJustification } from "@/lib/team-justification"
import { BrainCircuit, TrendingUp, Shield, SlidersHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"

const SECTION_ICONS = [TrendingUp, Shield, SlidersHorizontal]

export function TeamJustificationPanel({
  team,
  adj,
  winProbability,
}: {
  team: Team
  adj: TeamAdjustment
  winProbability: number
}) {
  const justification = useMemo(
    () => generateTeamJustification(team, adj, winProbability),
    [team, adj, winProbability],
  )

  return (
    <section className="rounded-xl border border-primary/25 bg-gradient-to-br from-primary/8 via-card to-card p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <BrainCircuit className="size-4 text-primary" />
          基于大数据与战术模型的胜率预测依据
        </h3>
        <div className="text-right">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            夺冠概率
          </p>
          <p className="font-mono text-2xl font-bold tracking-tight text-primary">
            {justification.winProbability.toFixed(1)}%
          </p>
          <p
            className={cn(
              "font-mono text-[10px]",
              justification.ratingDelta >= 0 ? "text-primary" : "text-accent",
            )}
          >
            战力 {justification.effectiveRating.toFixed(1)}
            {justification.ratingDelta !== 0 && (
              <>
                {" "}
                ({justification.ratingDelta >= 0 ? "+" : ""}
                {justification.ratingDelta.toFixed(1)} 微调)
              </>
            )}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {justification.sections.map((section, i) => {
          const Icon = SECTION_ICONS[i] ?? BrainCircuit
          return (
            <div
              key={section.title}
              className="rounded-lg border border-border/60 bg-background/50 p-4"
            >
              <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold text-foreground">
                <span className="flex size-6 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="size-3.5" />
                </span>
                {section.title}
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground">{section.content}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
