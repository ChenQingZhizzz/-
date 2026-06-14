"use client"

import { useMemo, useState } from "react"
import { useSim } from "@/lib/sim-store"
import { TEAMS } from "@/lib/teams"
import { Input } from "@/components/ui/input"
import { Search, ChevronDown, Cpu, CalendarClock } from "lucide-react"
import { cn } from "@/lib/utils"

const VERSIONS = ["v2.6 · 神经网络", "v2.4 · 泊松模型", "v1.9 · ELO 基线"]

export function Topbar() {
  const { search, setSearch, modelVersion, setModelVersion } = useSim()
  const [open, setOpen] = useState(false)
  const [verOpen, setVerOpen] = useState(false)

  const results = useMemo(() => {
    if (!search.trim()) return []
    const q = search.trim().toLowerCase()
    return TEAMS.filter(
      (t) => t.name.toLowerCase().includes(q) || t.code.toLowerCase().includes(q) || t.style.includes(search.trim()),
    ).slice(0, 6)
  }, [search])

  return (
    <header className="flex items-center gap-4 border-b border-border bg-background/80 px-6 py-3 backdrop-blur">
      <div className="relative flex-1 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="检索球队 / 战术风格..."
          className="pl-9"
        />
        {open && results.length > 0 && (
          <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-lg border border-border bg-popover shadow-xl">
            {results.map((t) => (
              <div
                key={t.id}
                className="flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-secondary"
              >
                <span className="text-lg">{t.flag}</span>
                <span className="font-medium text-foreground">{t.name}</span>
                <span className="ml-auto font-mono text-xs text-muted-foreground">
                  {t.group}组 · {t.formation}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 md:flex">
          <CalendarClock className="size-4 text-primary" />
          <span className="font-mono text-xs text-muted-foreground">
            2026.06.11 揭幕 · <span className="text-foreground">距开赛 -180 天</span>
          </span>
        </div>

        <div className="relative">
          <button
            onClick={() => setVerOpen((o) => !o)}
            onBlur={() => setTimeout(() => setVerOpen(false), 150)}
            className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm transition-colors hover:bg-secondary"
          >
            <Cpu className="size-4 text-primary" />
            <span className="font-mono text-xs text-foreground">{modelVersion}</span>
            <ChevronDown className="size-3.5 text-muted-foreground" />
          </button>
          {verOpen && (
            <div className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-lg border border-border bg-popover shadow-xl">
              {VERSIONS.map((v) => (
                <button
                  key={v}
                  onClick={() => {
                    setModelVersion(v)
                    setVerOpen(false)
                  }}
                  className={cn(
                    "block w-full px-3 py-2.5 text-left font-mono text-xs hover:bg-secondary",
                    v === modelVersion ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {v}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
