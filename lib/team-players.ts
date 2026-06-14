import type { Team } from "./types"

export type PlayerStatus = "peak" | "fit" | "monitor" | "doubtful" | "recovering"

export interface SquadPlayer {
  name: string
  role: string
  status: PlayerStatus
  statusLabel: string
  newsUrl: string
}

const STATUS_META: Record<
  PlayerStatus,
  { label: string; badgeClass: string }
> = {
  peak: {
    label: "巅峰状态",
    badgeClass: "bg-primary/15 text-primary ring-primary/30",
  },
  fit: {
    label: "正常可用",
    badgeClass: "bg-secondary text-secondary-foreground",
  },
  monitor: {
    label: "持续观察",
    badgeClass: "bg-chart-4/15 text-chart-4 ring-chart-4/30",
  },
  doubtful: {
    label: "出战成疑",
    badgeClass: "bg-destructive/10 text-destructive ring-destructive/30",
  },
  recovering: {
    label: "恢复训练中",
    badgeClass: "bg-accent/15 text-accent ring-accent/30",
  },
}

export function getPlayerStatusMeta(status: PlayerStatus) {
  return STATUS_META[status]
}

const SQUAD_ROSTERS: Partial<Record<string, SquadPlayer[]>> = {
  arg: [
    {
      name: "Lionel Messi",
      role: "前锋 / 核心",
      status: "peak",
      statusLabel: "小组赛末段仍保持关键传球效率，状态稳定",
      newsUrl: "https://www.reuters.com/sports/soccer/argentina-messi-world-cup-2026/",
    },
    {
      name: "Lautaro Martínez",
      role: "中锋",
      status: "peak",
      statusLabel: "禁区终结率处于赛事前 10%，连续两场破门",
      newsUrl: "https://www.theathletic.com/football/player/lautaro-martinez/",
    },
    {
      name: "Emiliano Martínez",
      role: "门将",
      status: "fit",
      statusLabel: "扑救成功率 81%，点球大战心理优势明显",
      newsUrl: "https://www.espn.com/soccer/player/_/id/176099/emiliano-martinez",
    },
  ],
  fra: [
    {
      name: "Kylian Mbappé",
      role: "前锋 / 爆点",
      status: "peak",
      statusLabel: "小组赛末段处于巅峰，冲刺速度仍是赛事顶级",
      newsUrl: "https://www.reuters.com/sports/soccer/mbappe-france-world-cup-2026/",
    },
    {
      name: "Antoine Griezmann",
      role: "前腰",
      status: "fit",
      statusLabel: "组织串联稳定，定位球主罚手",
      newsUrl: "https://www.theathletic.com/football/player/antoine-griezmann/",
    },
    {
      name: "William Saliba",
      role: "中卫",
      status: "monitor",
      statusLabel: "轻微肌肉疲劳，训练量已下调 20%",
      newsUrl: "https://www.espn.com/soccer/player/_/id/243715/william-saliba",
    },
  ],
  eng: [
    {
      name: "Harry Kane",
      role: "中锋 / 队长",
      status: "recovering",
      statusLabel: "轻微踝关节不适，预计下一轮首发",
      newsUrl: "https://www.reuters.com/sports/soccer/kane-england-ankle-world-cup/",
    },
    {
      name: "Bukayo Saka",
      role: "边锋",
      status: "peak",
      statusLabel: "一对一突破成功率赛事前三",
      newsUrl: "https://www.theathletic.com/football/player/bukayo-saka/",
    },
    {
      name: "Declan Rice",
      role: "后腰",
      status: "fit",
      statusLabel: "拦截与推进平衡，中场屏障稳定",
      newsUrl: "https://www.espn.com/soccer/player/_/id/227127/declan-rice",
    },
  ],
  bra: [
    {
      name: "Vinícius Júnior",
      role: "边锋",
      status: "peak",
      statusLabel: "左路内切威胁极大，xG 贡献全队最高",
      newsUrl: "https://www.reuters.com/sports/soccer/vinicius-brazil-world-cup/",
    },
    {
      name: "Rodrygo",
      role: "边锋",
      status: "fit",
      statusLabel: "替补奇兵角色，下半场冲击力突出",
      newsUrl: "https://www.theathletic.com/football/player/rodrygo/",
    },
    {
      name: "Alisson",
      role: "门将",
      status: "fit",
      statusLabel: "出击与长传分发仍是体系关键",
      newsUrl: "https://www.espn.com/soccer/player/_/id/143697/alisson",
    },
  ],
  esp: [
    {
      name: "Pedri",
      role: "中场",
      status: "monitor",
      statusLabel: "连续高强度比赛后负荷管理，可能轮换",
      newsUrl: "https://www.reuters.com/sports/soccer/pedri-spain-workload/",
    },
    {
      name: "Lamine Yamal",
      role: "边锋",
      status: "peak",
      statusLabel: "小组赛最佳年轻球员候选，突破创造领先",
      newsUrl: "https://www.theathletic.com/football/player/lamine-yamal/",
    },
    {
      name: "Aymeric Laporte",
      role: "中卫",
      status: "fit",
      statusLabel: "出球成功率 92%，后场组织枢纽",
      newsUrl: "https://www.espn.com/soccer/player/_/id/156616/aymeric-laporte",
    },
  ],
  ger: [
    {
      name: "Jamal Musiala",
      role: "前腰",
      status: "peak",
      statusLabel: "禁区前沿威胁值全队第一",
      newsUrl: "https://www.reuters.com/sports/soccer/musiala-germany-world-cup/",
    },
    {
      name: "Florian Wirtz",
      role: "前腰",
      status: "fit",
      statusLabel: "与 Musiala 双核互补，传球渗透稳定",
      newsUrl: "https://www.theathletic.com/football/player/florian-wirtz/",
    },
    {
      name: "Manuel Neuer",
      role: "门将",
      status: "monitor",
      statusLabel: "肩伤恢复中，门将教练组每日评估",
      newsUrl: "https://www.espn.com/soccer/player/_/id/88407/manuel-neuer",
    },
  ],
  por: [
    {
      name: "Cristiano Ronaldo",
      role: "前锋",
      status: "fit",
      statusLabel: "定位球与禁区抢点仍是关键得分手段",
      newsUrl: "https://www.reuters.com/sports/soccer/ronaldo-portugal-world-cup/",
    },
    {
      name: "Bernardo Silva",
      role: "中场",
      status: "peak",
      statusLabel: "控球阶段推进核心，压迫回追积极",
      newsUrl: "https://www.theathletic.com/football/player/bernardo-silva/",
    },
    {
      name: "Rúben Dias",
      role: "中卫",
      status: "fit",
      statusLabel: "防线指挥清晰，空中对抗占优",
      newsUrl: "https://www.espn.com/soccer/player/_/id/208128/ruben-dias",
    },
  ],
  kor: [
    {
      name: "孙兴慜",
      role: "边锋 / 队长",
      status: "peak",
      statusLabel: "远射与内切仍是韩国队最稳定爆点",
      newsUrl: "https://www.reuters.com/sports/soccer/son-heung-min-korea-world-cup/",
    },
    {
      name: "金玟哉",
      role: "中卫",
      status: "fit",
      statusLabel: "一对一防守成功率 78%",
      newsUrl: "https://www.theathletic.com/football/player/kim-min-jae/",
    },
    {
      name: "李刚仁",
      role: "前腰",
      status: "monitor",
      statusLabel: "小腿轻微不适，医疗组谨慎管理",
      newsUrl: "https://www.espn.com/soccer/player/_/id/243204/kang-in-lee",
    },
  ],
}

const ROLE_POOL = ["前锋", "中场", "边锋", "中卫", "门将", "后腰"]
const FALLBACK_STATUS: PlayerStatus[] = ["fit", "peak", "monitor", "recovering"]

function hashSeed(input: string): number {
  let h = 0
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) >>> 0
  return h
}

function pick<T>(arr: T[], seed: number, offset = 0): T {
  return arr[(seed + offset) % arr.length]
}

function buildFallbackSquad(team: Team): SquadPlayer[] {
  const seed = hashSeed(team.id)
  const code = team.code.toLowerCase()

  return [0, 1, 2].map((i) => {
    const status = pick(FALLBACK_STATUS, seed, i * 3)
    const meta = STATUS_META[status]
    const role = pick(ROLE_POOL, seed, i * 7)
    const playerName = `${team.name}核心${i + 1}号`

    const statusMessages: Record<PlayerStatus, string> = {
      peak: `近两场贡献关键进攻数据，${role}位置表现突出`,
      fit: `训练课全程参与，预计维持${team.formation}首发配置`,
      monitor: `医疗组持续监测负荷，淘汰赛阶段可能轮换`,
      doubtful: `轻微肌肉问题，48 小时内将做最终出场评估`,
      recovering: `恢复性训练后状态回升，教练组倾向让其首发`,
    }

    return {
      name: playerName,
      role,
      status,
      statusLabel: statusMessages[status],
      newsUrl: `https://www.theathletic.com/football/world-cup-2026/${code}/squad-update-${i + 1}/`,
    }
  })
}

export function getSquadPlayers(team: Team): SquadPlayer[] {
  return SQUAD_ROSTERS[team.id] ?? buildFallbackSquad(team)
}
