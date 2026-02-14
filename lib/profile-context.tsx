"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import { type StudentProfile, defaultProfile } from "@/lib/universities"

interface ProfileContextType {
  profile: StudentProfile
  setProfile: (profile: StudentProfile) => void
  updateProfile: (updates: Partial<StudentProfile>) => void
  isProfileComplete: boolean
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined)

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<StudentProfile>(defaultProfile)

  const setProfile = useCallback((newProfile: StudentProfile) => {
    setProfileState(newProfile)
  }, [])

  const updateProfile = useCallback((updates: Partial<StudentProfile>) => {
    setProfileState((prev) => ({ ...prev, ...updates }))
  }, [])

  const isProfileComplete =
    profile.cgpa > 0 &&
    profile.ielts > 0 &&
    profile.gre > 0 &&
    profile.intendedCourse.length > 0 &&
    profile.budget > 0 &&
    profile.preferredCountry.length > 0

  return (
    <ProfileContext.Provider value={{ profile, setProfile, updateProfile, isProfileComplete }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  const context = useContext(ProfileContext)
  if (!context) {
    throw new Error("useProfile must be used within a ProfileProvider")
  }
  return context
}
