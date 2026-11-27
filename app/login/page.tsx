"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    const { error } = await authClient.signIn.email({
      email,
      password,
    })

    if (error) {
      setError(error.message || "Login failed")
      return
    }
    router.push("/dashboard")
    router.refresh()
  }
  return (
    <main>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required/>
        <button type="submit">Login</button>
        {error && <p>{error}</p>}
        <p>Dont have an account? <a href="/register">Sign up</a></p>
      </form>
    </main>
  )
}