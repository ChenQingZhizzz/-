import type { Team } from "./types"

export interface TeamNewsItem {
  id: string
  headline: string
  summary: string
  source: string
  publishedAt: string
  url: string
  category: "tactics" | "training" | "media" | "injury"
}

const WC2026_VENUES = [
  "达拉斯 AT&T 体育场",
  "迈阿密 Hard Rock 球场",
  "亚特兰大 Mercedes-Benz 球场",
  "洛杉矶 SoFi 体育场",
  "纽约/新泽西 MetLife 球场",
  "休斯顿 NRG 体育场",
  "西雅图 Lumen Field",
  "堪萨斯城 Arrowhead 球场",
]

const TEAM_NEWS_TEMPLATES: {
  category: TeamNewsItem["category"]
  headline: (team: Team, venue: string) => string
  summary: (team: Team) => string
  source: string
}[] = [
  {
    category: "training",
    headline: (team, venue) => `${team.name}在${venue}完成世界杯末段战术合练`,
    summary: (team) =>
      `教练组重点演练${team.formation}阵型下的由守转攻，定位球教练单独加练角球与任意球配合。`,
    source: "Reuters Sports",
  },
  {
    category: "tactics",
    headline: (team) => `战术调整信号：${team.name}主帅暗示可能微调阵型`,
    summary: (team) =>
      `根据对手压迫强度，球队或在${team.formation}与更保守的 5-4-1 之间切换，${team.style}仍是核心思路。`,
    source: "The Athletic",
  },
  {
    category: "media",
    headline: (team) => `${team.name}队长：球队已适应北美高温与密集赛程`,
    summary: () =>
      "队长在赛前发布会表示，医疗与恢复团队已将训练负荷控制在淘汰赛最佳区间。",
    source: "ESPN FC",
  },
  {
    category: "tactics",
    headline: (team) => `数据组报告：${team.name}高位逼抢成功率位列赛事前 15%`,
    summary: (team) =>
      `pressing 指数 ${team.pressing} 与 pace ${team.pace} 的协同，使球队在第三节段仍能保持压迫强度。`,
    source: "Opta Analyst",
  },
]

function hashSeed(input: string): number {
  let h = 0
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) >>> 0
  return h
}

function pickVenue(team: Team): string {
  const seed = hashSeed(team.id)
  return WC2026_VENUES[seed % WC2026_VENUES.length]
}

function hoursAgo(seed: number, offset: number): string {
  const hours = 1 + ((seed + offset * 5) % 18)
  if (hours < 6) return `${hours} 小时前`
  if (hours < 12) return "今天上午"
  return "昨天"
}

function slugify(text: string): string {
  return text
    .replace(/[^\w\u4e00-\u9fff]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48)
}

export function getTeamNews(team: Team): TeamNewsItem[] {
  const seed = hashSeed(team.id)
  const venue = pickVenue(team)
  const code = team.code.toLowerCase()

  const selected = [
    TEAM_NEWS_TEMPLATES[seed % TEAM_NEWS_TEMPLATES.length],
    TEAM_NEWS_TEMPLATES[(seed + 1) % TEAM_NEWS_TEMPLATES.length],
    TEAM_NEWS_TEMPLATES[(seed + 2) % TEAM_NEWS_TEMPLATES.length],
    TEAM_NEWS_TEMPLATES[(seed + 3) % TEAM_NEWS_TEMPLATES.length],
  ]

  return selected.map((tpl, i) => {
    const headline = tpl.headline(team, venue)
    return {
      id: `${team.id}-news-${i}`,
      headline,
      summary: tpl.summary(team),
      source: tpl.source,
      publishedAt: hoursAgo(seed, i),
      url: `https://www.theathletic.com/football/world-cup-2026/${code}/${slugify(headline)}/`,
      category: tpl.category,
    }
  })
}

export const NEWS_CATEGORY_LABEL: Record<TeamNewsItem["category"], string> = {
  tactics: "战术",
  training: "训练",
  media: "发布会",
  injury: "伤情",
}
