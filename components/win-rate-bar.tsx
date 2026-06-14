"use client"

import { cn } from "@/lib/utils"
import type { Prediction } from "@/lib/types"

export function WinRateBar({
  prediction,
  homeName,
  awayName,
  className,
}: {
  prediction: Prediction
  homeName?: string
  awayName?: string
  className?: string
}) {
  const { home, draw, away } = prediction
  return (
    <div className={cn("w-full", className)}>
      <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
        <span className="font-bold tracking-tight text-primary">{home.toFixed(1)}%</span>
        <span className="tracking-tight text-muted-foreground">平 {draw.toFixed(1)}%</span>
        <span className="font-bold tracking-tight text-accent">{away.toFixed(1)}%</span>
      </div>
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full bg-primary transition-all duration-500 ease-out"
          style={{ width: `${home}%` }}
        />
        <div
          className="h-full bg-muted-foreground/50 transition-all duration-500 ease-out"
          style={{ width: `${draw}%` }}
        />
        <div
          className="h-full bg-accent transition-all duration-500 ease-out"
          style={{ width: `${away}%` }}
        />
      </div>
      {(homeName || awayName) && (
        <div className="mt-1 flex items-center justify-between text-[10px] text-muted-foreground">
          <span>{homeName} 胜</span>
          <span>{awayName} 胜</span>
        </div>
      )}
    </div>
  )
}
