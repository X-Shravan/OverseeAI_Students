"use client"

import { useProfile } from "@/lib/profile-context"
import { getRecommendations } from "@/lib/universities"
import type { Page } from "@/components/navigation"
import { AlertCircle, ArrowRight, TrendingUp, Award, DollarSign } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

interface RoiDashboardProps {
  onNavigate: (page: Page) => void
}

export function RoiDashboard({ onNavigate }: RoiDashboardProps) {
  const { profile, isProfileComplete } = useProfile()

  if (!isProfileComplete) {
    return (
      <div>
        <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-card px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <AlertCircle className="h-5 w-5 text-muted-foreground" />
          </div>
          <h2 className="mt-4 text-sm font-semibold text-card-foreground">Profile Incomplete</h2>
          <p className="mt-1 max-w-sm text-[13px] text-muted-foreground">
            Complete your profile to see ROI analytics and comparisons.
          </p>
          <button
            onClick={() => onNavigate("profile")}
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Complete Profile
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    )
  }

  const results = getRecommendations(profile)

  if (results.length === 0) {
    return (
      <div>
        <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-card px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <AlertCircle className="h-5 w-5 text-muted-foreground" />
          </div>
          <h2 className="mt-4 text-sm font-semibold text-card-foreground">No Data Available</h2>
          <p className="mt-1 max-w-sm text-[13px] text-muted-foreground">
            No eligible universities found. Adjust your profile to see analytics.
          </p>
        </div>
      </div>
    )
  }

  const chartData = results.slice(0, 8).map((r) => ({
    name:
      r.university.university_name.length > 18
        ? r.university.university_name.substring(0, 16) + "..."
        : r.university.university_name,
    tuition: r.university.tuition_fee / 1000,
    salary: r.university.avg_salary / 1000,
  }))

  const highestROI = results.reduce((best, r) => (r.roi > best.roi ? r : best), results[0])
  const bestAdmission = results.reduce(
    (best, r) => (r.admissionChance > best.admissionChance ? r : best),
    results[0]
  )
  const avgSalary =
    results.reduce((sum, r) => sum + r.university.avg_salary, 0) / results.length

  const summaryCards = [
    {
      title: "Highest ROI",
      value: highestROI.university.university_name,
      sub: `${(highestROI.roi * 100).toFixed(0)}% return on investment`,
      icon: TrendingUp,
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      title: "Best Admission Chance",
      value: bestAdmission.university.university_name,
      sub: `${bestAdmission.admissionChance}% admission probability`,
      icon: Award,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Average Salary",
      value: `$${avgSalary.toLocaleString("en-US", { maximumFractionDigits: 0 })}`,
      sub: `Across ${results.length} universities`,
      icon: DollarSign,
      color: "text-chart-3",
      bg: "bg-chart-3/10",
    },
  ]

  return (
    <div className="space-y-6">
      <p className="text-[13px] text-muted-foreground">
        Financial analytics and comparisons for your {results.length} eligible universities.
      </p>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {summaryCards.map((card) => {
          const Icon = card.icon
          return (
            <div key={card.title} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-center gap-2.5">
                <div className={cn("flex h-8 w-8 items-center justify-center rounded-md", card.bg)}>
                  <Icon className={cn("h-4 w-4", card.color)} />
                </div>
                <span className="text-[13px] font-medium text-muted-foreground">{card.title}</span>
              </div>
              <p className="mt-3 text-balance text-sm font-semibold text-card-foreground">{card.value}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{card.sub}</p>
            </div>
          )
        })}
      </div>

      {/* Tuition vs Salary Chart */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-sm font-semibold text-card-foreground">Tuition vs Average Salary</h2>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          Annual tuition fees compared against expected average salaries (in $K)
        </p>
        <div className="mt-4 h-72 w-full sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11 }}
                className="fill-muted-foreground"
                angle={-20}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 11 }} className="fill-muted-foreground" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.375rem",
                  fontSize: "0.8125rem",
                }}
                labelStyle={{ color: "hsl(var(--card-foreground))", fontWeight: 600 }}
              />
              <Legend wrapperStyle={{ fontSize: "0.75rem" }} />
              <Bar dataKey="tuition" name="Tuition ($K)" fill="hsl(var(--chart-3))" radius={[3, 3, 0, 0]} />
              <Bar dataKey="salary" name="Avg Salary ($K)" fill="hsl(var(--chart-1))" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Admission Progress Bars */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-sm font-semibold text-card-foreground">Admission Probability</h2>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          Your calculated admission chance for each university
        </p>
        <div className="mt-5 space-y-3.5">
          {results.slice(0, 10).map((r, i) => (
            <div key={i}>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-card-foreground">
                  {r.university.university_name}
                </span>
                <span className="text-[13px] font-semibold text-primary">{r.admissionChance}%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-1000 ease-out"
                  style={{ width: `${r.admissionChance}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ROI Level Cards */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-sm font-semibold text-card-foreground">ROI Distribution</h2>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          Return on investment classification
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {(["High", "Medium", "Low"] as const).map((level) => {
            const count = results.filter((r) => r.roiLevel === level).length
            const colors = {
              High: { bg: "bg-accent/10", text: "text-accent", border: "border-accent/20" },
              Medium: { bg: "bg-chart-3/10", text: "text-chart-3", border: "border-chart-3/20" },
              Low: { bg: "bg-chart-4/10", text: "text-chart-4", border: "border-chart-4/20" },
            }
            const cfg = colors[level]
            return (
              <div
                key={level}
                className={cn("flex flex-col items-center rounded-lg border p-5", cfg.border, cfg.bg)}
              >
                <span className={cn("font-heading text-2xl font-bold", cfg.text)}>{count}</span>
                <span className="mt-0.5 text-xs font-medium text-muted-foreground">{level} ROI</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
