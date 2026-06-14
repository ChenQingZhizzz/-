"use client"

import { useEffect } from "react"
import { useSim } from "@/lib/sim-store"
import { teamById } from "@/lib/teams"
import { generateAnalysis } from "@/lib/analysis"
import { RadialGauge } from "./radial-gauge"
import { TacticRadar } from "./tactic-radar"
import { TacticSliders } from "./tactic-sliders"
import { WinRateBar } from "./win-rate-bar"
import { TeamLink } from "./team-link"
import { X, Sparkles, Swords } from "lucide-react"

function CompareRow({
  label,
  a,
  b,
}: {
  label: string
  a: number
  b: number
}) {
  const total = a + b
  const aPct = (a / total) * 100
  return (
    <div>
      <div className="mb-1 flex items-center justify-between font-mono text-xs">
        <span className="font-bold tracking-tight text-primary">{a}</span>
        <span className="text-[10px] text-muted-foreground">{label}</span>
        <span className="font-bold tracking-tight text-accent">{b}</span>
      </div>
      <div className="flex h-1.5 overflow-hidden rounded-full bg-secondary">
        <div className="h-full bg-primary" style={{ width: `${aPct}%` }} />
        <div className="h-full bg-accent" style={{ width: `${100 - aPct}%` }} />
      </div>
    </div>
  )
}

export function AnalyticsDrawer() {
  const { openMatchId, setOpenMatchId, matches, getPrediction } = useSim()
  const match = matches.find((m) => m.id === openMatchId)

  useEffect(() => {
    if (openMatchId) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [openMatchId])

  if (!match) return null
  const home = teamById(match.homeId)
  const away = teamById(match.awayId)
  if (!home || !away) return null

  const pred = getPrediction(match.homeId, match.awayId)
  const analysis = generateAnalysis(home, away, pred)

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-background/70 backdrop-blur-sm animate-in fade-in"
        onClick={() => setOpenMatchId(null)}
      />
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-xl flex-col border-l border-border bg-background shadow-2xl animate-in slide-in-from-right duration-300">
        {/* header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <Swords className="size-5 text-primary" />
            <div>
              <h2 className="text-sm font-semibold text-foreground">深度战术分析</h2>
              <p className="font-mono text-[11px] text-muted-foreground">{match.label} · {match.date}</p>
            </div>
          </div>
          <button
            onClick={() => setOpenMatchId(null)}
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="关闭"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {/* matchup header */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex flex-col items-center gap-1">
              <TeamLink
                teamId={home.id}
                showFlag
                flagClassName="text-4xl"
                className="flex-col gap-1 hover:bg-transparent"
              >
                <span className="text-sm font-medium">{home.name}</span>
              </TeamLink>
              <span className="font-mono text-[10px] text-muted-foreground">{home.formation}</span>
            </div>
            <span className="font-mono text-lg font-bold text-muted-foreground">VS</span>
            <div className="flex flex-col items-center gap-1">
              <TeamLink
                teamId={away.id}
                showFlag
                flagClassName="text-4xl"
                className="flex-col gap-1 hover:bg-transparent"
              >
                <span className="text-sm font-medium">{away.name}</span>
              </TeamLink>
              <span className="font-mono text-[10px] text-muted-foreground">{away.formation}</span>
            </div>
          </div>

          {/* core radial */}
          <section className="mb-6 rounded-xl border border-border bg-card p-5">
            <h3 className="mb-4 text-sm font-semibold text-foreground">核心胜负概率</h3>
            <div className="flex items-center justify-around">
              <RadialGauge value={pred.home} color="var(--primary)" label={`${home.name}胜`} />
              <RadialGauge value={pred.draw} color="var(--muted-foreground)" label="平局" />
              <RadialGauge value={pred.away} color="var(--accent)" label={`${away.name}胜`} />
            </div>
            <div className="mt-4">
              <WinRateBar prediction={pred} />
            </div>
          </section>

          {/* player power compare */}
          <section className="mb-6 rounded-xl border border-border bg-card p-5">
            <h3 className="mb-4 text-sm font-semibold text-foreground">球员战力对比</h3>
            <div className="flex flex-col gap-3">
              <CompareRow label="进攻核心指数" a={home.attack} b={away.attack} />
              <CompareRow label="防守稳固度" a={home.defense} b={away.defense} />
              <CompareRow label="中场控制力" a={home.midfield} b={away.midfield} />
              <CompareRow label="反击速度" a={home.counter} b={away.counter} />
              <CompareRow label="定位球威胁" a={home.setpiece} b={away.setpiece} />
            </div>
          </section>

          {/* radar */}
          <section className="mb-6 rounded-xl border border-border bg-card p-5">
            <h3 className="mb-2 text-sm font-semibold text-foreground">战术倾向五维图</h3>
            <div className="mb-3 flex items-center justify-center gap-5 text-xs">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span className="size-2.5 rounded-full bg-primary" />
                {home.name}
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span className="size-2.5 rounded-full bg-accent" />
                {away.name}
              </span>
            </div>
            <TacticRadar home={home} away={away} />
            <div className="mt-2 grid grid-cols-2 gap-3 text-center font-mono text-[10px] text-muted-foreground">
              <span>{home.style}</span>
              <span>{away.style}</span>
            </div>
          </section>

          {/* AI text */}
          <section className="mb-6 rounded-xl border border-primary/30 bg-primary/5 p-5">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Sparkles className="size-4 text-primary" />
              AI 战术复盘
            </h3>
            <div className="flex flex-col gap-3">
              {analysis.map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-muted-foreground">
                  <span className="mr-1.5 font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                  {p}
                </p>
              ))}
            </div>
          </section>

          {/* live tuning */}
          <section className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-4 text-sm font-semibold text-foreground">实时参数微调（联动胜率）</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="mb-3 flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <span className="size-2.5 rounded-full bg-primary" />
                  {home.name}
                </p>
                <TacticSliders teamId={home.id} compact />
              </div>
              <div>
                <p className="mb-3 flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <span className="size-2.5 rounded-full bg-accent" />
                  {away.name}
                </p>
                <TacticSliders teamId={away.id} compact />
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
