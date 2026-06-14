"use client"

import { SimProvider, useSim } from "@/lib/sim-store"
import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { OverviewView } from "@/components/views/overview-view"
import { ScheduleView } from "@/components/views/schedule-view"
import { RosterView } from "@/components/views/roster-view"
import { KnockoutView } from "@/components/views/knockout-view"
import { AnalyticsDrawer } from "@/components/analytics-drawer"
import { TeamProfileDrawer } from "@/components/team-profile-drawer"

function Workspace() {
  const { view } = useSim()
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          {view === "overview" && <OverviewView />}
          {view === "schedule" && <ScheduleView />}
          {view === "roster" && <RosterView />}
          {view === "knockout" && <KnockoutView />}
        </main>
      </div>
      <AnalyticsDrawer />
      <TeamProfileDrawer />
    </div>
  )
}

export default function Page() {
  return (
    <SimProvider>
      <Workspace />
    </SimProvider>
  )
}
