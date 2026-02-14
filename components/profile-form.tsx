"use client"

import { useState, type FormEvent } from "react"
import { useProfile } from "@/lib/profile-context"
import type { Page } from "@/components/navigation"
import { Loader2, Save, Sparkles, BookOpen, Wallet, Briefcase, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProfileFormProps {
  onNavigate: (page: Page) => void
  onToast: (message: string) => void
}

interface FormErrors {
  studentName?: string
  studentEmail?: string
  cgpa?: string
  ielts?: string
  gre?: string
  intendedCourse?: string
  budget?: string
  preferredCountry?: string
  careerGoal?: string
  preferredIndustry?: string
}

export function ProfileForm({ onNavigate, onToast }: ProfileFormProps) {
  const { profile, setProfile } = useProfile()

  const [form, setForm] = useState({
    studentName: profile.studentName || "",
    studentEmail: profile.studentEmail || "",
    cgpa: profile.cgpa || "",
    ielts: profile.ielts || "",
    gre: profile.gre || "",
    intendedCourse: profile.intendedCourse || "",
    budget: profile.budget || "",
    preferredCountry: profile.preferredCountry || "",
    careerGoal: profile.careerGoal || "",
    preferredIndustry: profile.preferredIndustry || "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [saving, setSaving] = useState(false)
  const [guiding, setGuiding] = useState(false)

  function validate(): FormErrors {
    const errs: FormErrors = {}

    const cgpa = Number(form.cgpa)
    const ielts = Number(form.ielts)
    const gre = Number(form.gre)
    const budget = Number(form.budget)

    if (!form.studentName.trim()) errs.studentName = "Name is required"
    if (!form.studentEmail.trim()) errs.studentEmail = "Email is required"

    if (!form.cgpa || cgpa <= 0 || cgpa > 10)
      errs.cgpa = "CGPA must be between 0.01 and 10"

    if (!form.ielts || ielts <= 0 || ielts > 9)
      errs.ielts = "IELTS must be between 0.5 and 9"

    if (!form.gre || gre <= 0 || gre > 340)
      errs.gre = "GRE must be between 1 and 340"

    if (!form.intendedCourse.trim())
      errs.intendedCourse = "Course is required"

    if (!form.budget || budget <= 0)
      errs.budget = "Budget must be greater than 0"

    if (!form.preferredCountry)
      errs.preferredCountry = "Select a country"

    if (!form.careerGoal.trim())
      errs.careerGoal = "Career goal is required"

    if (!form.preferredIndustry.trim())
      errs.preferredIndustry = "Preferred industry is required"

    return errs
  }

  function handleSave(e: FormEvent) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setSaving(true)

    setTimeout(() => {
      setProfile({
        studentName: form.studentName,
        studentEmail: form.studentEmail,
        cgpa: Number(form.cgpa),
        ielts: Number(form.ielts),
        gre: Number(form.gre),
        intendedCourse: form.intendedCourse,
        budget: Number(form.budget),
        preferredCountry: form.preferredCountry,
        careerGoal: form.careerGoal,
        preferredIndustry: form.preferredIndustry,
      })

      setSaving(false)
      onToast("Profile saved successfully!")
    }, 800)
  }

  function handleGetGuidance() {
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setGuiding(true)

    setTimeout(() => {
      setProfile({
        studentName: form.studentName,
        studentEmail: form.studentEmail,
        cgpa: Number(form.cgpa),
        ielts: Number(form.ielts),
        gre: Number(form.gre),
        intendedCourse: form.intendedCourse,
        budget: Number(form.budget),
        preferredCountry: form.preferredCountry,
        careerGoal: form.careerGoal,
        preferredIndustry: form.preferredIndustry,
      })

      setGuiding(false)
      onNavigate("recommendations")
    }, 800)
  }

 const countries = ["All", "USA", "Canada", "Germany", "Australia", "UK"]

  const inputClass = (fieldName: keyof FormErrors) =>
    cn(
      "block w-full rounded-md border bg-card px-3 py-2 text-sm text-card-foreground shadow-sm transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring",
      errors[fieldName] ? "border-destructive" : "border-input"
    )

  return (
    <div className="mx-auto max-w-3xl">
      <form onSubmit={handleSave} className="space-y-6">

        {/* Basic Information Section */}
        <section className="rounded-lg border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border px-6 py-4">
            <User className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold text-card-foreground">
              Basic Information
            </h2>
          </div>

          <div className="grid gap-5 p-6 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[13px] font-medium">
                Student Name *
              </label>
              <input
                type="text"
                placeholder="Enter full name"
                value={form.studentName}
                onChange={(e) =>
                  setForm({ ...form, studentName: e.target.value })
                }
                className={inputClass("studentName")}
              />
              {errors.studentName && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.studentName}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-medium">
                Email *
              </label>
              <input
                type="email"
                placeholder="Enter email address"
                value={form.studentEmail}
                onChange={(e) =>
                  setForm({ ...form, studentEmail: e.target.value })
                }
                className={inputClass("studentEmail")}
              />
              {errors.studentEmail && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.studentEmail}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Academic Section */}
        <section className="rounded-lg border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border px-6 py-4">
            <BookOpen className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold">Academic Details</h2>
          </div>
          <div className="grid gap-5 p-6 sm:grid-cols-2">
            <input
              type="number"
              placeholder="CGPA"
              value={form.cgpa}
              onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
              className={inputClass("cgpa")}
            />
            <input
              type="number"
              placeholder="IELTS"
              value={form.ielts}
              onChange={(e) => setForm({ ...form, ielts: e.target.value })}
              className={inputClass("ielts")}
            />
            <input
              type="number"
              placeholder="GRE"
              value={form.gre}
              onChange={(e) => setForm({ ...form, gre: e.target.value })}
              className={inputClass("gre")}
            />
            <input
              type="text"
              placeholder="Intended Course"
              value={form.intendedCourse}
              onChange={(e) =>
                setForm({ ...form, intendedCourse: e.target.value })
              }
              className={inputClass("intendedCourse")}
            />
          </div>
        </section>

        {/* Financial Section */}
        <section className="rounded-lg border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border px-6 py-4">
            <Wallet className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold">Financial Details</h2>
          </div>
          <div className="grid gap-5 p-6 sm:grid-cols-2">
            <input
              type="number"
              placeholder="Budget"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
              className={inputClass("budget")}
            />
            <select
              value={form.preferredCountry}
              onChange={(e) =>
                setForm({ ...form, preferredCountry: e.target.value })
              }
              className={inputClass("preferredCountry")}
            >
              <option value="All">All Countries</option>
              {countries.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </section>

        {/* Career Section */}
        <section className="rounded-lg border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border px-6 py-4">
            <Briefcase className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold">Career Details</h2>
          </div>
          <div className="grid gap-5 p-6">
            <textarea
              placeholder="Career Goal"
              value={form.careerGoal}
              onChange={(e) =>
                setForm({ ...form, careerGoal: e.target.value })
              }
              className={inputClass("careerGoal")}
            />
            <input
              type="text"
              placeholder="Preferred Industry"
              value={form.preferredIndustry}
              onChange={(e) =>
                setForm({ ...form, preferredIndustry: e.target.value })
              }
              className={inputClass("preferredIndustry")}
            />
          </div>
        </section>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? "Saving..." : "Save Profile"}
          </button>

          <button
            type="button"
            onClick={handleGetGuidance}
            disabled={guiding}
            className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm"
          >
            {guiding ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {guiding ? "Processing..." : "Get Guidance"}
          </button>
        </div>
      </form>
    </div>
  )
}
