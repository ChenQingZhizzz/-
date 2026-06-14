import { TEAMS } from "./teams"
import { effectiveRating } from "./predict"
import type { TeamAdjustment } from "./types"

export function getChampionProbability(
  teamId: string,
  getAdj: (id: string) => TeamAdjustment,
): number {
  const rated = TEAMS.map((t) => ({
    id: t.id,
    weight: Math.pow(effectiveRating(t, getAdj(t.id)), 4),
  }))
  const total = rated.reduce((sum, item) => sum + item.weight, 0)
  const entry = rated.find((item) => item.id === teamId)
  if (!entry || total === 0) return 0
  return Math.round((entry.weight / total) * 1000) / 10
}

export function getChampionOddsRanking(getAdj: (id: string) => TeamAdjustment) {
  const rated = TEAMS.map((t) => ({
    team: t,
    p: getChampionProbability(t.id, getAdj),
  }))
  return rated.sort((a, b) => b.p - a.p)
}
