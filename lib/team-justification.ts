import type { Team, TeamAdjustment } from "./types"
import { DEFAULT_ADJ, effectiveRating } from "./predict"

export interface JustificationSection {
  title: string
  content: string
}

export interface TeamJustification {
  winProbability: number
  effectiveRating: number
  ratingDelta: number
  sections: JustificationSection[]
}

function describePressingStyle(pressing: number): string {
  if (pressing >= 82) return "高位逼抢（Gegenpressing）"
  if (pressing >= 72) return "中高位协同压迫"
  if (pressing >= 62) return "阶段性逼抢与落位防守结合"
  return "低位防守与区域协防"
}

function describeDefensiveBlock(defense: number, pressing: number): string {
  if (defense >= 84 && pressing < 75) return "低位密集防守（Low Block）"
  if (defense >= 80) return "结构化防线与快速回撤"
  if (pressing >= 80) return "高位防线配合门将扩大化站位"
  return "弹性防守与快速落位"
}

function describeAttackProfile(team: Team): string {
  const traits: string[] = []
  if (team.attack >= 88) traits.push("禁区终结能力处于赛事顶级梯队")
  else if (team.attack >= 80) traits.push("进攻三区创造能力稳定")
  else traits.push("进攻更多依赖整体配合与定位球")

  if (team.counter >= 82) traits.push(`反击速度指数 ${team.counter} 可在转换阶段惩罚对手`)
  if (team.setpiece >= 78) traits.push(`定位球威胁 ${team.setpiece} 是打破僵局的备用方案`)
  if (team.possession >= 82) traits.push(`控球倾向 ${team.possession} 支持持续压制`)

  return traits.join("；")
}

function sliderImpactLines(team: Team, adj: TeamAdjustment, delta: number): string[] {
  const lines: string[] = []
  const formDelta = adj.form - DEFAULT_ADJ.form
  const injuryDelta = adj.injury - DEFAULT_ADJ.injury
  const aggDelta = adj.aggression - DEFAULT_ADJ.aggression

  if (formDelta !== 0) {
    const direction = formDelta > 0 ? "拉升" : "拖累"
    lines.push(
      `核心球员状态滑块（${adj.form}，基准 50）${direction}综合战力约 ${Math.abs(formDelta * 0.5).toFixed(1)} 点，直接影响前场终结与关键传球成功率。`,
    )
  }

  if (injuryDelta !== 0) {
    const direction = injuryDelta > 0 ? "削弱" : "改善"
    lines.push(
      `伤病率参数（${adj.injury}%）较默认值${injuryDelta > 0 ? "上升" : "下降"}，${direction}阵容深度与轮换弹性，淘汰赛阶段影响尤为显著。`,
    )
  }

  if (aggDelta !== 0) {
    if (adj.aggression > 80) {
      lines.push(
        `战术侵略度 ${adj.aggression} 已处高位区间，模型对后场空档风险加权提高，对阵速度型对手时胜率波动增大。`,
      )
    } else if (adj.aggression < 50) {
      lines.push(
        `战术侵略度 ${adj.aggression} 偏保守，压制对手组织的能力下降，但防守稳定性获得正向修正。`,
      )
    } else {
      lines.push(
        `战术侵略度 ${adj.aggression} 处于平衡区间，进攻压迫与防守站位之间维持模型最优解附近。`,
      )
    }
  }

  if (lines.length === 0) {
    lines.push(
      "三项实时滑块均处于默认基准，当前夺冠概率完全由基础战力指标与战术五维数据驱动，未引入额外人工扰动。",
    )
  }

  if (Math.abs(delta) >= 0.5) {
    lines.push(
      `综合微调后战力变动 ${delta >= 0 ? "+" : ""}${delta.toFixed(1)}，对应夺冠概率${delta >= 0 ? "上调" : "下调"}约 ${(Math.abs(delta) * 0.08).toFixed(1)}–${(Math.abs(delta) * 0.15).toFixed(1)} 个百分点（模型估算区间）。`,
    )
  }

  return lines
}

export function generateTeamJustification(
  team: Team,
  adj: TeamAdjustment,
  winProbability: number,
): TeamJustification {
  const currentRating = effectiveRating(team, adj)
  const baseRating = effectiveRating(team, DEFAULT_ADJ)
  const delta = currentRating - baseRating

  const pressingStyle = describePressingStyle(team.pressing)
  const defensiveBlock = describeDefensiveBlock(team.defense, team.pressing)
  const attackProfile = describeAttackProfile(team)

  const attacking: JustificationSection = {
    title: "进攻端依据",
    content: [
      `${team.name} 在 ${team.formation} 体系下进攻核心指数 ${team.attack}/100，`,
      `${team.style}。`,
      attackProfile + "。",
      team.midfield >= 84
        ? `中场控制力 ${team.midfield} 为前场持续供能，预计在对阵高压球队时仍能保持第三进攻线路。`
        : team.midfield >= 76
          ? `中场 ${team.midfield} 具备足够传导能力，转换阶段可快速找到边路突破点。`
          : `中场 ${team.midfield} 更倾向直接找前锋，进攻效率高度依赖少数核心球员状态。`,
      adj.form > 55
        ? `当前核心状态滑块偏高（${adj.form}），模型对 xG 转化效率给予 +${((adj.form - 50) * 0.4).toFixed(1)}% 加权。`
        : adj.form < 45
          ? `状态滑块偏低（${adj.form}），前场配合精度与射门选择被模型下调。`
          : "",
    ]
      .filter(Boolean)
      .join(""),
  }

  const defensive: JustificationSection = {
    title: "防守端依据",
    content: [
      `防守稳固度 ${team.defense}/100，战术风格为${defensiveBlock}，`,
      `配合 ${pressingStyle}（pressing ${team.pressing}）。`,
      team.defense >= 86
        ? "面对顶级进攻线时，模型赋予较高的零封概率与低 xGA 预期，是淘汰赛走远的结构性优势。"
        : team.defense >= 78
          ? "防线组织度可应对多数小组赛对手，但对阵速度型反击时身后空间仍是主要风险点。"
          : "防守更多依赖整体落位与门将表现，面对高强度压迫时失球预期偏高。",
      team.counter >= 80
        ? `反击速度 ${team.counter} 提供「守转攻」二次得分可能，降低纯防守策略的被动性。`
        : `反击指数 ${team.counter} 一般，领先后的控场能力将决定能否守住胜果。`,
    ].join(" "),
  }

  const sliderImpact: JustificationSection = {
    title: "实时变量影响",
    content: sliderImpactLines(team, adj, delta).join(" "),
  }

  return {
    winProbability,
    effectiveRating: currentRating,
    ratingDelta: delta,
    sections: [attacking, defensive, sliderImpact],
  }
}
