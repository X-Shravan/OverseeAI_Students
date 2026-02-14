"use client"

import { useState, useCallback } from "react"
import { ProfileProvider } from "@/lib/profile-context"
import { Navigation, type Page } from "@/components/navigation"
import { Dashboard } from "@/components/dashboard"
import { ProfileForm } from "@/components/profile-form"
import { Recommendations } from "@/components/recommendations"
import { RoiDashboard } from "@/components/roi-dashboard"
import { ProfileView } from "@/components/profile-view"
import { Toast } from "@/components/toast-notification"

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard")
  const [toastMessage, setToastMessage] = useState("")
  const [showToast, setShowToast] = useState(false)

  const handleNavigate = useCallback((page: Page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleToast = useCallback((message: string) => {
    setToastMessage(message)
    setShowToast(true)
  }, [])

  const handleCloseToast = useCallback(() => {
    setShowToast(false)
  }, [])

  const pageTitle: Record<Page, string> = {
    dashboard: "Dashboard",
    profile: "Student Profile",
    recommendations: "Recommendations",
    roi: "ROI Analytics",
    "view-profile": "My Profile",
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main content area */}
      <div className="lg:pl-64">
        {/* Top bar for desktop */}
        <header className="hidden h-16 items-center border-b border-border bg-card px-8 lg:flex">
          <h1 className="text-sm font-semibold text-foreground">{pageTitle[currentPage]}</h1>
          <div className="ml-auto flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              S
            </div>
          </div>
        </header>

        <main className="px-4 py-6 pt-20 lg:px-8 lg:py-8 lg:pt-8">
          {currentPage === "dashboard" && <Dashboard onNavigate={handleNavigate} />}
          {currentPage === "profile" && (
            <ProfileForm onNavigate={handleNavigate} onToast={handleToast} />
          )}
          {currentPage === "recommendations" && (
            <Recommendations onNavigate={handleNavigate} />
          )}
          {currentPage === "roi" && <RoiDashboard onNavigate={handleNavigate} />}
          {currentPage === "view-profile" && (
            <ProfileView onNavigate={handleNavigate} onToast={handleToast} />
          )}
        </main>
      </div>

      <Toast message={toastMessage} show={showToast} onClose={handleCloseToast} />
    </div>
  )
}

export default function Home() {
  return (
    <ProfileProvider>
      <AppContent />
    </ProfileProvider>
  )
}
