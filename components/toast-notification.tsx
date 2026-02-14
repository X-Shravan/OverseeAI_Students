"use client"

import { useEffect, useState } from "react"
import { CheckCircle2, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface ToastProps {
  message: string
  show: boolean
  onClose: () => void
}

export function Toast({ message, show, onClose }: ToastProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (show) {
      setVisible(true)
      const timer = setTimeout(() => {
        setVisible(false)
        setTimeout(onClose, 300)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [show, onClose])

  if (!show && !visible) return null

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-[100] flex items-center gap-2.5 rounded-md border border-accent/20 bg-card px-4 py-3 shadow-lg transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      )}
      role="alert"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
      <p className="text-sm font-medium text-card-foreground">{message}</p>
      <button onClick={onClose} className="ml-2 text-muted-foreground transition-colors hover:text-foreground" aria-label="Dismiss notification">
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
