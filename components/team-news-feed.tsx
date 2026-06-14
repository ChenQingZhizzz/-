"use client"

import type { Team } from "@/lib/types"
import { getTeamNews, NEWS_CATEGORY_LABEL } from "@/lib/team-news"
import { getSquadPlayers, getPlayerStatusMeta } from "@/lib/team-players"
import { Newspaper, ExternalLink, UserRound } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

const CATEGORY_STYLE: Record<string, string> = {
  tactics: "border-primary/30 bg-primary/5 text-primary",
  training: "border-chart-4/30 bg-chart-4/5 text-chart-4",
  media: "border-accent/30 bg-accent/5 text-accent",
  injury: "border-destructive/30 bg-destructive/5 text-destructive",
}

export function TeamNewsFeed({ team }: { team: Team }) {
  const teamNews = getTeamNews(team)
  const players = getSquadPlayers(team)

  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
        <Newspaper className="size-4 text-primary" />
        最新动态 & 伤情新闻
      </h3>

      <div className="mb-5">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          球队动态
        </p>
        <ul className="flex flex-col divide-y divide-border/60">
          {teamNews.map((item) => (
            <li key={item.id}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block py-3.5 transition-colors first:pt-0 last:pb-0"
              >
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className={cn(
                      "rounded-md px-1.5 py-0 font-mono text-[9px] uppercase",
                      CATEGORY_STYLE[item.category],
                    )}
                  >
                    {NEWS_CATEGORY_LABEL[item.category]}
                  </Badge>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {item.publishedAt}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground/70">
                    · {item.source}
                  </span>
                </div>
                <p className="text-sm font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                  {item.headline}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground/80">
                  {item.summary}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium text-primary opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100">
                  阅读全文
                  <ExternalLink className="size-3" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="mb-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          <UserRound className="size-3" />
          核心球员状态
        </p>
        <ul className="flex flex-col gap-2.5">
          {players.map((player) => {
            const meta = getPlayerStatusMeta(player.status)
            return (
              <li
                key={player.name}
                className="rounded-lg border border-border/80 bg-secondary/20 px-3 py-2.5 transition-colors hover:border-primary/30 hover:bg-secondary/40"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <a
                    href={player.newsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/player flex min-w-0 flex-1 flex-col gap-0.5"
                  >
                    <span className="text-sm font-semibold text-foreground transition-colors group-hover/player:text-primary">
                      {player.name}
                      <ExternalLink className="ml-1 inline size-3 opacity-0 transition-opacity group-hover/player:opacity-70" />
                    </span>
                    <span className="text-[11px] text-muted-foreground">{player.role}</span>
                  </a>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ring-1 ring-inset",
                      meta.badgeClass,
                    )}
                  >
                    {meta.label}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {player.statusLabel}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
