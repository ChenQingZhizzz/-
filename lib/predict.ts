import type { Match, Prediction, Team, TeamAdjustment } from "./types"
import { teamsByGroup, GROUPS } from "./teams"

export const DEFAULT_ADJ: TeamAdjustment = { injury: 10, aggression: 60, form: 50 }

// 根据基础属性与用户微调计算综合战力评分
export function effectiveRating(team: Team, adj: TeamAdjustment): number {
  const base = team.attack * 0.4 + team.defense * 0.35 + team.midfield * 0.25
  // 状态：50为基准，每点 ±0.5%
  const formMod = (adj.form - 50) * 0.5
  // 伤病：越高战力越低
  const injuryMod = -adj.injury * 0.4
  // 侵略度：适度提升进攻但过高降低稳定性
  const aggMod = (adj.aggression - 60) * 0.15 - Math.max(0, adj.aggression - 80) * 0.4
  return Math.max(1, base + formMod + injuryMod + aggMod)
}

// 基于双方综合战力的胜平负概率模型（Mock Algorithm）
export function predict(
  home: Team,
  away: Team,
  homeAdj: TeamAdjustment,
  awayAdj: TeamAdjustment,
): Prediction {
  const rh = effectiveRating(home, homeAdj)
  const ra = effectiveRating(away, awayAdj)
  const diff = rh - ra

  // logistic 转换为胜率基底
  const homeBase = 1 / (1 + Math.pow(10, -diff / 18))

  // 平局概率：实力越接近平局越高
  const drawProb = 0.30 * Math.exp(-Math.pow(diff / 22, 2)) + 0.10

  const remain = 1 - drawProb
  const homeP = remain * homeBase
  const awayP = remain * (1 - homeBase)

  const total = homeP + drawProb + awayP
  return {
    home: Math.round((homeP / total) * 1000) / 10,
    draw: Math.round((drawProb / total) * 1000) / 10,
    away: Math.round((awayP / total) * 1000) / 10,
  }
}

// 预测比分（用于淘汰赛推演）
export function expectedGoals(team: Team, opp: Team, adj: TeamAdjustment, oppAdj: TeamAdjustment): number {
  const atk = team.attack + (adj.form - 50) * 0.5 - adj.injury * 0.3 + (adj.aggression - 60) * 0.2
  const def = opp.defense + (oppAdj.form - 50) * 0.3 - oppAdj.injury * 0.3
  return Math.max(0.2, (atk - def) / 22 + 1.3)
}

// ---- 赛程生成 ----
// 简单分布在 6/11 - 6/27
function groupMatchDate(index: number): string {
  const start = new Date("2026-06-11")
  start.setDate(start.getDate() + Math.floor(index / 6))
  return `${start.getMonth() + 1}月${start.getDate()}日`
}

export function generateGroupMatches(): Match[] {
  const matches: Match[] = []
  let no = 1
  GROUPS.forEach((g) => {
    const teams = teamsByGroup(g)
    // round robin within group (4 teams -> 6 matches)
    for (let i = 0; i < teams.length; i++) {
      for (let j = i + 1; j < teams.length; j++) {
        const isOpener = no === 1
        matches.push({
          id: `g-${g}-${teams[i].id}-${teams[j].id}`,
          stage: "group",
          group: g,
          matchNo: no,
          label: isOpener ? "揭幕战" : `${g}组 · 第${no}场`,
          homeId: teams[i].id,
          awayId: teams[j].id,
          date: groupMatchDate(no - 1),
          status: no <= 4 ? "模拟完成" : no <= 10 ? "战术推演中" : "未开始",
        })
        no++
      }
    }
  })
  return matches
}

export const STAGE_LABELS: Record<string, string> = {
  group: "小组赛",
  r32: "32强赛",
  r16: "16强赛",
  qf: "1/4决赛",
  sf: "半决赛",
  final: "总决赛",
}

export const STAGE_DATES: Record<string, string> = {
  group: "6月11日 - 6月27日",
  r32: "6月28日 - 7月3日",
  r16: "7月4日 - 7月7日",
  qf: "7月9日 - 7月11日",
  sf: "7月14日 - 7月15日",
  final: "7月19日",
}
