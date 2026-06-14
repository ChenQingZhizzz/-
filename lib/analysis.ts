import type { Team, Prediction } from "./types"

// 模拟 AI 深度战术复盘文本生成
export function generateAnalysis(home: Team, away: Team, pred: Prediction): string[] {
  const lines: string[] = []
  const favored = pred.home > pred.away ? home : away
  const under = pred.home > pred.away ? away : home
  const gap = Math.abs(pred.home - pred.away)

  // 开场定性
  if (gap < 8) {
    lines.push(
      `这是一场势均力敌的对决。${home.name}（${home.formation}）与 ${away.name}（${away.formation}）综合实力接近，胜负或将取决于临场状态与定位球把握，平局概率高达 ${pred.draw.toFixed(1)}%。`,
    )
  } else {
    lines.push(
      `模型给出 ${favored.name} ${(pred.home > pred.away ? pred.home : pred.away).toFixed(1)}% 的明显胜率优势。其 ${favored.formation} 体系下的${favored.style}将对 ${under.name} 构成持续压力。`,
    )
  }

  // 中场博弈
  if (home.midfield > away.midfield + 5) {
    lines.push(
      `中场是本场胜负手——${home.name} 的中场控制力（${home.midfield}）显著强于对手，能够有效压制 ${away.name} 的由守转攻节奏，掌握比赛主动权。`,
    )
  } else if (away.midfield > home.midfield + 5) {
    lines.push(
      `${away.name} 中场控制力（${away.midfield}）占优，预计将通过传球渗透撕扯 ${home.name} 的防线，${home.name} 需依靠快速反击寻找机会。`,
    )
  } else {
    lines.push(`双方中场实力相当，预计中场绞杀激烈，攻防转换速度将成为打破僵局的关键变量。`)
  }

  // 攻防关系
  if (favored.attack > under.defense + 8) {
    lines.push(
      `进攻端，${favored.name} 的进攻核心指数（${favored.attack}）压制了 ${under.name} 的防守稳固度（${under.defense}），边路与禁区前沿将是其重点打击区域。`,
    )
  } else {
    lines.push(
      `${under.name} 的防守稳固度（${under.defense}）足以抗衡对手的进攻火力，若能保持防线纪律，有机会通过反击或定位球制造冷门。`,
    )
  }

  // 风险提示
  lines.push(
    `需要注意：${favored.name} 在高位逼抢（${favored.pressing}）后留下的身后空间，可能被 ${under.name} 的反击速度（${under.counter}）利用，边路防空与回追将决定能否守住优势。`,
  )

  return lines
}
