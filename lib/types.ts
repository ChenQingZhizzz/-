export type Confederation = "UEFA" | "CONMEBOL" | "CONCACAF" | "CAF" | "AFC" | "OFC"

export interface Team {
  id: string
  name: string // 中文队名
  code: string // 3 letter code
  flag: string // emoji flag
  group: string // A-L
  confederation: Confederation
  // 量化战力指标 (0-100)
  attack: number // 进攻核心指数
  defense: number // 防守稳固度
  midfield: number // 中场控制力
  formation: string // e.g. "4-3-3"
  style: string // 战术风格描述
  // 战术五维 (0-100)
  pressing: number // 高位逼抢
  counter: number // 反击速度
  possession: number // 控球倾向
  setpiece: number // 定位球
  pace: number // 整体节奏
}

export interface TeamAdjustment {
  injury: number // 伤病率 0-100 (越高越差)
  aggression: number // 战术侵略度 0-100
  form: number // 核心球员状态 0-100 (50为基准)
}

export interface Match {
  id: string
  stage: Stage
  group?: string
  label: string // 如 "L组 - 第45场" 或 "揭幕战"
  matchNo: number
  homeId: string
  awayId: string
  date: string // ISO-ish display
  status: MatchStatus
}

export type MatchStatus = "未开始" | "战术推演中" | "模拟完成"

export type Stage = "group" | "r32" | "r16" | "qf" | "sf" | "final"

export interface Prediction {
  home: number // 胜率 %
  draw: number
  away: number
}

export type View = "overview" | "schedule" | "roster" | "knockout"
