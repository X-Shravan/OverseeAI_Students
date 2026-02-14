"use client"

import { useProfile } from "@/lib/profile-context"
import { getRecommendations } from "@/lib/universities"
import type { Page } from "@/components/navigation"
import { cn } from "@/lib/utils"
import { AlertCircle, ArrowRight, Shield, Target, Flame } from "lucide-react"

interface RecommendationsProps {
  onNavigate: (page: Page) => void
}

export function Recommendations({ onNavigate }: RecommendationsProps) {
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
            Complete your student profile first to receive personalized university recommendations.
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

  const categoryConfig = {
    Safe: { bg: "bg-accent/10", text: "text-accent", border: "border-accent/20", icon: Shield },
    Moderate: { bg: "bg-chart-3/10", text: "text-chart-3", border: "border-chart-3/20", icon: Target },
    Ambitious: { bg: "bg-chart-4/10", text: "text-chart-4", border: "border-chart-4/20", icon: Flame },
  }

  const roiConfig = {
    High: { bg: "bg-accent/10", text: "text-accent" },
    Medium: { bg: "bg-chart-3/10", text: "text-chart-3" },
    Low: { bg: "bg-chart-4/10", text: "text-chart-4" },
  }

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[13px] text-muted-foreground">
            {results.length > 0
              ? `Found ${results.length} universities matching your profile. Sorted by ROI.`
              : "No universities match your current profile criteria."}
          </p>
        </div>
        {results.length > 0 && (
          <button
            onClick={() => onNavigate("roi")}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            ROI Analytics
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-card px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <AlertCircle className="h-5 w-5 text-muted-foreground" />
          </div>
          <h2 className="mt-4 text-sm font-semibold text-card-foreground">No Eligible Universities</h2>
          <p className="mt-1 max-w-sm text-[13px] text-muted-foreground">
            Try adjusting your budget, preferred country, or academic scores to see more results.
          </p>
          <button
            onClick={() => onNavigate("profile")}
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Edit Profile
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <>
          {/* Summary pills */}
          <div className="mb-4 flex flex-wrap gap-2">
            {(["Safe", "Moderate", "Ambitious"] as const).map((cat) => {
              const count = results.filter((r) => r.category === cat).length
              const cfg = categoryConfig[cat]
              return (
                <span
                  key={cat}
                  className={cn("inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium", cfg.bg, cfg.text, cfg.border)}
                >
                  <cfg.icon className="h-3 w-3" />
                  {count} {cat}
                </span>
              )
            })}
          </div>

          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-lg border border-border bg-card md:block">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">University</th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Country</th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Category</th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Admission %</th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">ROI</th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">ROI Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {results.map((r, i) => {
                  const catCfg = categoryConfig[r.category]
                  const roiCfg = roiConfig[r.roiLevel]
                  return (
                    <tr key={i} className="text-sm transition-colors hover:bg-muted/30">
                      <td className="px-4 py-3.5 font-medium text-card-foreground">
                        {r.university.university_name}
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground">{r.university.country}</td>
                      <td className="px-4 py-3.5">
                        <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold", catCfg.bg, catCfg.text)}>
                          <catCfg.icon className="h-3 w-3" />
                          {r.category}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-primary transition-all duration-700"
                              style={{ width: `${r.admissionChance}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-card-foreground">{r.admissionChance}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-card-foreground">
                        {(r.roi * 100).toFixed(0)}%
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={cn("inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold", roiCfg.bg, roiCfg.text)}>
                          {r.roiLevel}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="flex flex-col gap-3 md:hidden">
            {results.map((r, i) => {
              const catCfg = categoryConfig[r.category]
              const roiCfg = roiConfig[r.roiLevel]
              return (
                <div key={i} className="rounded-lg border border-border bg-card p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-card-foreground">{r.university.university_name}</p>
                      <p className="text-xs text-muted-foreground">{r.university.country}</p>
                    </div>
                    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold", catCfg.bg, catCfg.text)}>
                      <catCfg.icon className="h-3 w-3" />
                      {r.category}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    <div>
                      <p className="text-[11px] text-muted-foreground">Admission</p>
                      <p className="text-sm font-semibold text-card-foreground">{r.admissionChance}%</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-muted-foreground">ROI</p>
                      <p className="text-sm font-semibold text-card-foreground">{(r.roi * 100).toFixed(0)}%</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-muted-foreground">Level</p>
                      <span className={cn("inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold", roiCfg.bg, roiCfg.text)}>
                        {r.roiLevel}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-700"
                      style={{ width: `${r.admissionChance}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
