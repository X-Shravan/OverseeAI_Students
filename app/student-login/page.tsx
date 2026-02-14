"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export default function StudentLogin() {
  const router = useRouter()

  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [studentName, setStudentName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleAuth() {
    setLoading(true)
    setError("")

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        setError(error.message)
      } else {
        router.push("/")
      }
    } else {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {
        setError(error.message)
      } else {
        // Insert into students table
        await supabase.from("students").insert({
          user_id: data.user?.id,
          student_name: studentName,
          email: email,
        })

        router.push("/")
      }
    }

    setLoading(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
        <h2 className="mb-4 text-xl font-semibold text-center">
          {isLogin ? "Student Login" : "Student Signup"}
        </h2>

        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            className="mb-3 w-full rounded border p-2"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          className="mb-3 w-full rounded border p-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="mb-3 w-full rounded border p-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="mb-2 text-sm text-red-500">{error}</p>}

        <button
          onClick={handleAuth}
          disabled={loading}
          className="w-full rounded bg-blue-600 p-2 text-white"
        >
          {loading ? "Processing..." : isLogin ? "Login" : "Signup"}
        </button>

        <p
          onClick={() => setIsLogin(!isLogin)}
          className="mt-3 cursor-pointer text-center text-sm text-blue-600"
        >
          {isLogin ? "Create new account" : "Already have account? Login"}
        </p>
      </div>
    </div>
  )
}
