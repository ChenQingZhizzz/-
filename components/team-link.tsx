"use client"

import { teamById } from "@/lib/teams"
import { useSim } from "@/lib/sim-store"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface TeamLinkProps {
  teamId: string
  className?: string
  showFlag?: boolean
  flagClassName?: string
  children?: ReactNode
}

export function TeamLink({
  teamId,
  className,
  showFlag = false,
  flagClassName,
  children,
}: TeamLinkProps) {
  const { openTeamProfile } = useSim()
  const team = teamById(teamId)
  if (!team) return null

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        openTeamProfile(teamId)
      }}
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-md text-left transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        className,
      )}
      aria-label={`查看 ${team.name} 球队详情`}
    >
      {showFlag && (
        <span
          className={cn(
            "transition-transform group-hover:scale-110",
            flagClassName,
          )}
        >
          {team.flag}
        </span>
      )}
      {children ?? <span className="underline-offset-2 group-hover:underline">{team.name}</span>}
    </button>
  )
}
