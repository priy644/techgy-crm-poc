"use client"

import { Users, TrendingUp, Target, CheckCircle } from "lucide-react"

interface StatsCardsProps {
  total: number
  interested: number
  qualified: number
  closedWon: number
}

export function StatsCards({ total, interested, qualified, closedWon }: StatsCardsProps) {
  const stats = [
    {
      label: "Total Leads",
      value: total,
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Interested",
      value: interested,
      icon: TrendingUp,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Qualified",
      value: qualified,
      icon: Target,
      color: "text-violet-600",
      bg: "bg-violet-50",
    },
    {
      label: "Closed Won",
      value: closedWon,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-lg border bg-card p-4 flex items-center gap-4"
        >
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.bg}`}>
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
          </div>
          <div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
