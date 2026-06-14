"use client"

import { createContext, useContext, useState, useCallback, useMemo, type ReactNode } from "react"
import type { TeamAdjustment, Match, View } from "@/lib/types"
import { DEFAULT_ADJ, generateGroupMatches, predict } from "@/lib/predict"
import { teamById } from "@/lib/teams"
import type { Prediction } from "@/lib/types"

interface SimContextValue {
  view: View
  setView: (v: View) => void
  modelVersion: string
  setModelVersion: (v: string) => void
  search: string
  setSearch: (s: string) => void
  matches: Match[]
  adjustments: Record<string, TeamAdjustment>
  getAdj: (teamId: string) => TeamAdjustment
  setAdj: (teamId: string, adj: Partial<TeamAdjustment>) => void
  resetAdj: (teamId: string) => void
  getPrediction: (homeId: string, awayId: string) => Prediction
  openMatchId: string | null
  setOpenMatchId: (id: string | null) => void
  openTeamId: string | null
  setOpenTeamId: (id: string | null) => void
  openTeamProfile: (teamId: string) => void
  bracketGenerated: boolean
  generateBracket: () => void
  bracketSeed: number
}

const SimContext = createContext<SimContextValue | null>(null)

export function SimProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>("overview")
  const [modelVersion, setModelVersion] = useState("v2.6 · 神经网络")
  const [search, setSearch] = useState("")
  const [matches] = useState<Match[]>(() => generateGroupMatches())
  const [adjustments, setAdjustments] = useState<Record<string, TeamAdjustment>>({})
  const [openMatchId, setOpenMatchId] = useState<string | null>(null)
  const [openTeamId, setOpenTeamId] = useState<string | null>(null)
  const [bracketGenerated, setBracketGenerated] = useState(false)
  const [bracketSeed, setBracketSeed] = useState(0)

  const getAdj = useCallback(
    (teamId: string): TeamAdjustment => adjustments[teamId] ?? DEFAULT_ADJ,
    [adjustments],
  )

  const setAdj = useCallback((teamId: string, adj: Partial<TeamAdjustment>) => {
    setAdjustments((prev) => ({
      ...prev,
      [teamId]: { ...(prev[teamId] ?? DEFAULT_ADJ), ...adj },
    }))
  }, [])

  const resetAdj = useCallback((teamId: string) => {
    setAdjustments((prev) => {
      const next = { ...prev }
      delete next[teamId]
      return next
    })
  }, [])

  const getPrediction = useCallback(
    (homeId: string, awayId: string): Prediction => {
      const home = teamById(homeId)
      const away = teamById(awayId)
      if (!home || !away) return { home: 33.3, draw: 33.3, away: 33.4 }
      return predict(home, away, getAdj(homeId), getAdj(awayId))
    },
    [getAdj],
  )

  const generateBracket = useCallback(() => {
    setBracketGenerated(true)
    setBracketSeed((s) => s + 1)
    setView("knockout")
  }, [])

  const openTeamProfile = useCallback((teamId: string) => {
    setOpenMatchId(null)
    setOpenTeamId(teamId)
  }, [])

  const value = useMemo<SimContextValue>(
    () => ({
      view,
      setView,
      modelVersion,
      setModelVersion,
      search,
      setSearch,
      matches,
      adjustments,
      getAdj,
      setAdj,
      resetAdj,
      getPrediction,
      openMatchId,
      setOpenMatchId,
      openTeamId,
      setOpenTeamId,
      openTeamProfile,
      bracketGenerated,
      generateBracket,
      bracketSeed,
    }),
    [
      view,
      modelVersion,
      search,
      matches,
      adjustments,
      getAdj,
      setAdj,
      resetAdj,
      getPrediction,
      openMatchId,
      openTeamId,
      openTeamProfile,
      bracketGenerated,
      generateBracket,
      bracketSeed,
    ],
  )

  return <SimContext.Provider value={value}>{children}</SimContext.Provider>
}

export function useSim() {
  const ctx = useContext(SimContext)
  if (!ctx) throw new Error("useSim must be used within SimProvider")
  return ctx
}
