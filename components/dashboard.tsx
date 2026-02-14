"use client"

import { useProfile } from "@/lib/profile-context"
import { getRecommendations, calculateAdmissionChance } from "@/lib/universities"
import type { Page } from "@/components/navigation"
import {
  TrendingUp,
  DollarSign,
  GraduationCap,
  MapPin,
  ArrowRight,
  UserCog,
  Shield,
  Target,
  Flame,
  Info,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardProps {
  onNavigate: (page: Page) => void
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { profile, isProfileComplete } = useProfile()

  const recommendations = isProfileComplete ? getRecommendations(profile) : []
  const admissionProbability = isProfileComplete
    ? calculateAdmissionChance(profile.cgpa, profile.ielts, profile.gre)
    : 0
  const averageROI =
    recommendations.length > 0
      ? (recommendations.reduce((sum, r) => sum + r.roi, 0) / recommendations.length) * 100
      : 0

  const summaryCards = [
    {
      title: "Admission Probability",
      value: isProfileComplete ? `${admissionProbability}%` : "--",
      subtitle: isProfileComplete ? "Based on your scores" : "Complete profile",
      icon: TrendingUp,
      color: "text-chart-1",
      bg: "bg-chart-1/10",
    },
    {
      title: "Average ROI",
      value: isProfileComplete ? `${averageROI.toFixed(0)}%` : "--",
      subtitle: isProfileComplete ? "Across eligible universities" : "Complete profile",
      icon: DollarSign,
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      title: "Eligible Universities",
      value: isProfileComplete ? `${recommendations.length}` : "--",
      subtitle: isProfileComplete ? `of 18 total` : "Complete profile",
      icon: GraduationCap,
      color: "text-chart-3",
      bg: "bg-chart-3/10",
    },
    {
      title: "Preferred Country",
      value: profile.preferredCountry || "--",
      subtitle: profile.preferredCountry ? "Selected region" : "Not selected",
      icon: MapPin,
      color: "text-chart-5",
      bg: "bg-chart-5/10",
    },
  ]

  const safeCount = recommendations.filter((r) => r.category === "Safe").length
  const moderateCount = recommendations.filter((r) => r.category === "Moderate").length
  const ambitiousCount = recommendations.filter((r) => r.category === "Ambitious").length

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      {!isProfileComplete && (
        <div className="flex items-start gap-3 rounded-lg border border-chart-1/20 bg-chart-1/5 p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-chart-1" />
          <div>
            <p className="text-sm font-medium text-foreground">
              Complete your profile to get started
            </p>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              Fill in your academic scores, budget, and preferences to receive personalized university recommendations.
            </p>
          </div>
          <button
            onClick={() => onNavigate("profile")}
            className="ml-auto shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Complete Profile
          </button>
        </div>
      )}

      {/* Metric cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.title}
              className="rounded-lg border border-border bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-muted-foreground">{card.title}</span>
                <div className={cn("flex h-8 w-8 items-center justify-center rounded-md", card.bg)}>
                  <Icon className={cn("h-4 w-4", card.color)} />
                </div>
              </div>
              <p className="mt-2 font-heading text-2xl font-bold tracking-tight text-card-foreground">
                {card.value}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">{card.subtitle}</p>
            </div>
          )
        })}
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => onNavigate("profile")}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <UserCog className="h-4 w-4" />
          {isProfileComplete ? "Update Profile" : "Create Profile"}
        </button>
        {isProfileComplete && (
          <>
            <button
              onClick={() => onNavigate("recommendations")}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
            >
              <GraduationCap className="h-4 w-4" />
              View Recommendations
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => onNavigate("roi")}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
            >
              <TrendingUp className="h-4 w-4" />
              ROI Analytics
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </>
        )}
      </div>

      {/* Category breakdown */}
      {isProfileComplete && recommendations.length > 0 && (
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="text-sm font-semibold text-card-foreground">University Classification</h2>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Breakdown by admission difficulty level
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Safe", count: safeCount, icon: Shield, color: "text-accent", bg: "bg-accent/10", barColor: "bg-accent" },
              { label: "Moderate", count: moderateCount, icon: Target, color: "text-chart-3", bg: "bg-chart-3/10", barColor: "bg-chart-3" },
              { label: "Ambitious", count: ambitiousCount, icon: Flame, color: "text-chart-4", bg: "bg-chart-4/10", barColor: "bg-chart-4" },
            ].map((item) => {
              const Icon = item.icon
              const pct = recommendations.length > 0 ? (item.count / recommendations.length) * 100 : 0
              return (
                <div key={item.label} className="rounded-md border border-border p-4">
                  <div className="flex items-center gap-2">
                    <div className={cn("flex h-7 w-7 items-center justify-center rounded-md", item.bg)}>
                      <Icon className={cn("h-3.5 w-3.5", item.color)} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                      <p className="text-lg font-bold text-card-foreground">{item.count}</p>
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn("h-full rounded-full transition-all duration-700", item.barColor)}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Top universities quick list */}
      {isProfileComplete && recommendations.length > 0 && (
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-card-foreground">Top Universities by ROI</h2>
              <p className="mt-0.5 text-[13px] text-muted-foreground">
                Showing top 5 highest return-on-investment matches
              </p>
            </div>
            <button
              onClick={() => onNavigate("recommendations")}
              className="text-xs font-medium text-primary hover:underline"
            >
              View all
            </button>
          </div>
          <div className="mt-4 overflow-hidden rounded-md border border-border">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">University</th>
                  <th className="hidden px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell">Country</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">ROI</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recommendations.slice(0, 5).map((r, i) => {
                  const catColors = {
                    Safe: "bg-accent/10 text-accent",
                    Moderate: "bg-chart-3/10 text-chart-3",
                    Ambitious: "bg-chart-4/10 text-chart-4",
                  }
                  return (
                    <tr key={i} className="text-sm transition-colors hover:bg-muted/30">
                      <td className="px-4 py-3 font-medium text-card-foreground">{r.university.university_name}</td>
                      <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">{r.university.country}</td>
                      <td className="px-4 py-3 font-medium text-card-foreground">{(r.roi * 100).toFixed(0)}%</td>
                      <td className="px-4 py-3">
                        <span className={cn("inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold", catColors[r.category])}>
                          {r.category}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
