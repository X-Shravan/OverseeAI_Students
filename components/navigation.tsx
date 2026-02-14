"use client"

import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  User,
  GraduationCap,
  BarChart3,
  LogOut,
  Globe,
  Menu,
  X,
  ChevronRight,
} from "lucide-react"
import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export type Page =
  | "dashboard"
  | "profile"
  | "recommendations"
  | "roi"
  | "view-profile"

interface NavigationProps {
  currentPage: Page
  onNavigate: (page: Page) => void
}

const navItems: { id: Page; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "profile", label: "Student Profile", icon: User },
  { id: "recommendations", label: "Recommendations", icon: GraduationCap },
  { id: "roi", label: "ROI Analytics", icon: BarChart3 },
]

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const router = useRouter()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push("/student-login")
  }

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-sidebar lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
            <Globe className="h-4 w-4 text-sidebar-primary-foreground" />
          </div>
          <div>
            <span className="font-heading text-sm font-bold tracking-tight text-sidebar-foreground">
              GlobalPath AI
            </span>
            <p className="text-[11px] leading-none text-sidebar-muted">
              Study Abroad Platform
            </p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4">
          <ul className="flex flex-col gap-0.5">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-md px-3 py-2 text-[13px] font-medium transition-colors",
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {isActive && (
                      <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                    )}
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="my-4 border-t border-sidebar-border" />

          <button
            onClick={() => onNavigate("view-profile")}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-[13px] font-medium text-sidebar-muted transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            <User className="h-4 w-4 shrink-0" />
            My Profile
          </button>
        </nav>

        <div className="border-t border-sidebar-border px-3 py-3">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-[13px] font-medium text-sidebar-muted transition-colors hover:bg-red-500 hover:text-white"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-card px-4 lg:hidden">
        <span className="font-heading text-sm font-bold">GlobalPath AI</span>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-md border"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-sidebar p-4 lg:hidden">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id)
                  setMobileOpen(false)
                }}
                className="flex w-full items-center gap-3 py-2"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            )
          })}

          <button
            onClick={handleLogout}
            className="mt-4 flex w-full items-center gap-3 py-2 text-red-500"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </aside>
      )}
    </>
  )
}
