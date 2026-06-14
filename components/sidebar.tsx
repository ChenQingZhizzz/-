"use client"

import { useSim } from "@/lib/sim-store"
import { cn } from "@/lib/utils"
import { LayoutDashboard, CalendarDays, Users, GitBranch, Swords, Zap } from "lucide-react"
import type { View } from "@/lib/types"
import { Button } from "@/components/ui/button"

const NAV: { id: View; label: string; desc: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "赛事总览大屏", desc: "实时积分 · 今日对阵", icon: LayoutDashboard },
  { id: "schedule", label: "完整赛程与小组赛", desc: "12 组 · 48 队", icon: CalendarDays },
  { id: "roster", label: "球队阵容与战术微调", desc: "调整球队属性", icon: Users },
  { id: "knockout", label: "淘汰赛沙盘推演", desc: "可视化晋级树", icon: GitBranch },
]

export function Sidebar() {
  const { view, setView, generateBracket } = useSim()

  return (
    <aside className="flex w-72 shrink-0 flex-col border-r border-border bg-sidebar">
      <div className="flex items-center gap-3 border-b border-border px-5 py-5">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Swords className="size-5" />
        </div>
        <div className="leading-tight">
          <p className="font-mono text-sm font-bold tracking-tight text-foreground">WC 2026 · 战术大脑</p>
          <p className="text-xs text-muted-foreground">胜负预测 / 战术分析看板</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1.5 p-3">
        {NAV.map((item) => {
          const Icon = item.icon
          const active = view === item.id
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={cn(
                "group flex items-start gap-3 rounded-lg px-3 py-3 text-left transition-colors",
                active
                  ? "bg-primary/15 text-foreground ring-1 ring-primary/40"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md transition-colors",
                  active ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground group-hover:text-foreground",
                )}
              >
                <Icon className="size-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-medium">{item.label}</span>
                <span className="block text-xs text-muted-foreground">{item.desc}</span>
              </span>
            </button>
          )
        })}
      </nav>

      <div className="border-t border-border p-3">
        <Button onClick={generateBracket} className="w-full gap-2 font-medium">
          <Zap className="size-4" />
          全赛事一键推演
        </Button>
        <p className="mt-3 px-1 text-[10px] leading-relaxed text-muted-foreground">
          本看板为纯个人数据分析参考工具，所有概率均由模拟算法生成，与博彩无关。
        </p>
      </div>
    </aside>
  )
}
