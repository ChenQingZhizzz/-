import type { Team, TeamAdjustment } from "./types"
import { GROUPS, teamsByGroup } from "./teams"
import { effectiveRating } from "./predict"

export interface BracketTeam {
  team: Team
  rating: number
}

export interface BracketMatch {
  id: string
  home?: BracketTeam
  away?: BracketTeam
  homeWin: number // 胜率 %（已剔除平局，淘汰赛分胜负）
  winner?: BracketTeam
}

export interface BracketRound {
  stage: string
  label: string
  matches: BracketMatch[]
}

// 淘汰赛胜率（不含平局，点球决胜归入胜率）
function knockoutWinProb(a: number, b: number): number {
  const diff = a - b
  return 1 / (1 + Math.pow(10, -diff / 18))
}

function simulate(home: BracketTeam, away: BracketTeam, seed: number, id: string): BracketMatch {
  const p = knockoutWinProb(home.rating, away.rating)
  // 用 seed + id 生成确定性的"随机"结果，但偏向高胜率方
  const hash = [...id].reduce((s, c) => s + c.charCodeAt(0), seed)
  const roll = ((hash * 9301 + 49297) % 233280) / 233280
  const winner = roll < p ? home : away
  return { id, home, away, homeWin: Math.round(p * 1000) / 10, winner }
}

export function buildBracket(getAdj: (id: string) => TeamAdjustment, seed: number): BracketRound[] {
  // 各组按战力排名，取前两名 + 8 个最佳第三名 -> 32 队
  const ranked = GROUPS.map((g) =>
    teamsByGroup(g)
      .map((t) => ({ team: t, rating: effectiveRating(t, getAdj(t.id)) }))
      .sort((a, b) => b.rating - a.rating),
  )

  const firsts = ranked.map((r) => r[0])
  const seconds = ranked.map((r) => r[1])
  const thirds = ranked
    .map((r) => r[2])
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8)

  // 32 队池：12 头名 + 12 第二 + 8 最佳第三
  const pool: BracketTeam[] = [...firsts, ...seconds, ...thirds].sort((a, b) => b.rating - a.rating)

  // 蛇形排序配对：1v32, 2v31 ... 形成 16 场 R32
  const r32Pairs: [BracketTeam, BracketTeam][] = []
  for (let i = 0; i < 16; i++) {
    r32Pairs.push([pool[i], pool[31 - i]])
  }

  const rounds: BracketRound[] = []

  function playRound(stage: string, label: string, pairs: [BracketTeam, BracketTeam][]): BracketTeam[] {
    const matches = pairs.map((p, i) => simulate(p[0], p[1], seed, `${stage}-${i}`))
    rounds.push({ stage, label, matches })
    return matches.map((m) => m.winner!)
  }

  const r32Winners = playRound("r32", "32强赛", r32Pairs)
  const r16Pairs: [BracketTeam, BracketTeam][] = []
  for (let i = 0; i < r32Winners.length; i += 2) r16Pairs.push([r32Winners[i], r32Winners[i + 1]])

  const r16Winners = playRound("r16", "16强赛", r16Pairs)
  const qfPairs: [BracketTeam, BracketTeam][] = []
  for (let i = 0; i < r16Winners.length; i += 2) qfPairs.push([r16Winners[i], r16Winners[i + 1]])

  const qfWinners = playRound("qf", "1/4决赛", qfPairs)
  const sfPairs: [BracketTeam, BracketTeam][] = []
  for (let i = 0; i < qfWinners.length; i += 2) sfPairs.push([qfWinners[i], qfWinners[i + 1]])

  const sfWinners = playRound("sf", "半决赛", sfPairs)
  playRound("final", "总决赛", [[sfWinners[0], sfWinners[1]]])

  return rounds
}
