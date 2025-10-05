"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getUsers, saveUsers, setCurrentUser, type User } from "@/lib/db"

export default function RegisterPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [name, setName] = useState("")
  const [role, setRole] = useState<"student" | "admin">("student")
  const [error, setError] = useState("")

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validation
    if (!username || !password || !name) {
      setError("Bütün xanaları doldurun")
      return
    }

    if (password !== confirmPassword) {
      setError("Şifrələr uyğun gəlmir")
      return
    }

    if (password.length < 6) {
      setError("Şifrə ən azı 6 simvoldan ibarət olmalıdır")
      return
    }

    const users = getUsers()

    // Check if username already exists
    if (users.find((u) => u.username === username)) {
      setError("Bu istifadəçi adı artıq mövcuddur")
      return
    }

    // Create new user
    const newUser: User = {
      id: String(users.length + 1),
      username,
      password,
      name,
      role,
    }

    // Save to database
    saveUsers([...users, newUser])

    // Auto login
    setCurrentUser(newUser)

    // Redirect to dashboard
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Qeydiyyat</CardTitle>
            <CardDescription>Yeni hesab yaradın</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Ad Soyad</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Adınızı daxil edin"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="username">İstifadəçi adı</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="İstifadəçi adı seçin"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Rol</Label>
                <Select value={role} onValueChange={(value: "student" | "admin") => setRole(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Şagird</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Şifrə</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ən azı 6 simvol"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Şifrəni təsdiq edin</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Şifrəni yenidən daxil edin"
                />
              </div>

              {error && <p className="text-sm text-destructive">{error}</p>}

              <Button type="submit" className="w-full">
                Qeydiyyatdan keç
              </Button>

              <p className="text-sm text-center text-muted-foreground">
                Artıq hesabınız var?{" "}
                <Link href="/login" className="text-primary hover:underline">
                  Daxil olun
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
