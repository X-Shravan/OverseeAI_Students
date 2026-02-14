"use client"

import { useState } from "react"
import { useProfile } from "@/lib/profile-context"
import type { Page } from "@/components/navigation"
import {
  Loader2,
  Save,
  Pencil,
  BookOpen,
  Wallet,
  Briefcase,
  AlertCircle,
  ArrowRight,
  X,
  User,
} from "lucide-react"

interface ProfileViewProps {
  onNavigate: (page: Page) => void
  onToast: (message: string) => void
}

export function ProfileView({ onNavigate, onToast }: ProfileViewProps) {
  const { profile, setProfile, isProfileComplete } = useProfile()
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [editForm, setEditForm] = useState({ ...profile })

  if (!isProfileComplete) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-card px-6 py-16 text-center">
        <AlertCircle className="h-5 w-5 text-muted-foreground" />
        <h2 className="mt-4 text-sm font-semibold">No Profile Data</h2>
        <p className="mt-1 text-[13px] text-muted-foreground">
          You haven't created your profile yet.
        </p>
        <button
          onClick={() => onNavigate("profile")}
          className="mt-5 rounded-md bg-primary px-4 py-2 text-sm text-white"
        >
          Create Profile
        </button>
      </div>
    )
  }

  function handleSave() {
    setSaving(true)

    setTimeout(() => {
      setProfile({
        studentName: editForm.studentName,
        studentEmail: editForm.studentEmail,
        cgpa: Number(editForm.cgpa),
        ielts: Number(editForm.ielts),
        gre: Number(editForm.gre),
        intendedCourse: editForm.intendedCourse,
        budget: Number(editForm.budget),
        preferredCountry: editForm.preferredCountry,
        careerGoal: editForm.careerGoal,
        preferredIndustry: editForm.preferredIndustry,
      })

      setSaving(false)
      setEditing(false)
      onToast("Profile updated successfully!")
    }, 600)
  }

  function startEditing() {
    setEditForm({ ...profile })
    setEditing(true)
  }

  const inputClass =
    "block w-full rounded-md border border-input bg-card px-3 py-2 text-sm"

  const countries = ["USA", "Canada", "Germany", "Australia", "UK"]

  const sections = [
    {
      title: "Basic Information",
      icon: User,
      fields: [
        { label: "Student Name", key: "studentName" as const, type: "text", value: profile.studentName },
        { label: "Email", key: "studentEmail" as const, type: "text", value: profile.studentEmail },
      ],
    },
    {
      title: "Academic Details",
      icon: BookOpen,
      fields: [
        { label: "CGPA", key: "cgpa" as const, type: "number", value: profile.cgpa },
        { label: "IELTS Score", key: "ielts" as const, type: "number", value: profile.ielts },
        { label: "GRE Score", key: "gre" as const, type: "number", value: profile.gre },
        { label: "Intended Course", key: "intendedCourse" as const, type: "text", value: profile.intendedCourse },
      ],
    },
    {
      title: "Financial Details",
      icon: Wallet,
      fields: [
        {
          label: "Budget (USD)",
          key: "budget" as const,
          type: "number",
          value: `$${profile.budget?.toLocaleString("en-US")}`,
        },
        { label: "Preferred Country", key: "preferredCountry" as const, type: "select", value: profile.preferredCountry },
      ],
    },
    {
      title: "Career Details",
      icon: Briefcase,
      fields: [
        { label: "Career Goal", key: "careerGoal" as const, type: "textarea", value: profile.careerGoal },
        { label: "Preferred Industry", key: "preferredIndustry" as const, type: "text", value: profile.preferredIndustry },
      ],
    },
  ]

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-[13px] text-muted-foreground">
          {editing ? "Edit your profile details below." : "Your saved student profile information."}
        </p>

        {!editing ? (
          <button
            onClick={startEditing}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs text-white"
          >
            <Pencil className="h-3 w-3" />
            Edit
          </button>
        ) : (
          <button
            onClick={() => setEditing(false)}
            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs"
          >
            <X className="h-3 w-3" />
            Cancel
          </button>
        )}
      </div>

      <div className="space-y-6">
        {sections.map((section) => {
          const Icon = section.icon
          return (
            <section key={section.title} className="rounded-lg border bg-card">
              <div className="flex items-center gap-2 border-b px-6 py-4">
                <Icon className="h-4 w-4 text-primary" />
                <h2 className="text-sm font-semibold">{section.title}</h2>
              </div>

              <div className="divide-y">
                {section.fields.map((field) => (
                  <div key={field.key} className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:gap-8">
                    <span className="w-40 text-[13px] font-medium text-muted-foreground">
                      {field.label}
                    </span>

                    {editing ? (
                      <div className="flex-1">
                        {field.type === "select" ? (
                          <select
                            value={editForm[field.key] as string}
                            onChange={(e) =>
                              setEditForm({ ...editForm, [field.key]: e.target.value })
                            }
                            className={inputClass}
                          >
                            {countries.map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        ) : field.type === "textarea" ? (
                          <textarea
                            rows={2}
                            value={editForm[field.key] as string}
                            onChange={(e) =>
                              setEditForm({ ...editForm, [field.key]: e.target.value })
                            }
                            className={inputClass}
                          />
                        ) : (
                          <input
                            type={field.type}
                            value={editForm[field.key] as string | number}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                [field.key]:
                                  field.type === "number"
                                    ? Number(e.target.value)
                                    : e.target.value,
                              })
                            }
                            className={inputClass}
                          />
                        )}
                      </div>
                    ) : (
                      <span className="text-sm">{field.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )
        })}

        {editing && (
          <div className="flex gap-3 border-t pt-6">
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm text-white"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              onClick={() => setEditing(false)}
              className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
