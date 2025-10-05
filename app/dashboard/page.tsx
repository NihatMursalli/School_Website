"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getCurrentUser, getArticles, type User, type Article } from "@/lib/db"
import Link from "next/link"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [articles, setArticles] = useState<Article[]>([])
  const [filter, setFilter] = useState<"all" | "official-news" | "official-article" | "student-article">("all")

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
    } else {
      setUser(currentUser)
      setArticles(getArticles())
    }
  }, [router])

  if (!user) return null

  const filteredArticles = filter === "all" ? articles : articles.filter((a) => a.category === filter)

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-4xl space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Xoş gəldiniz, {user.name}!</h1>
            <p className="text-muted-foreground">Rol: {user.role === "admin" ? "Admin" : "Şagird"}</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{user.role === "admin" ? "Admin Panel" : "Şagird Panel"}</CardTitle>
              <CardDescription>Məqalə əlavə edin</CardDescription>
            </CardHeader>
            <CardContent className="flex gap-4">
              {user.role === "admin" && (
                <Button asChild>
                  <Link href="/post">Rəsmi Məqalə Yaz</Link>
                </Button>
              )}
              <Button asChild variant="outline">
                <Link href="/student-post">Şagird Məqaləsi Yaz</Link>
              </Button>
            </CardContent>
          </Card>

          <div>
            <div className="flex gap-2 mb-4">
              <Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")}>
                Hamısı
              </Button>
              <Button
                variant={filter === "official-news" ? "default" : "outline"}
                onClick={() => setFilter("official-news")}
              >
                Rəsmi Xəbərlər
              </Button>
              <Button
                variant={filter === "official-article" ? "default" : "outline"}
                onClick={() => setFilter("official-article")}
              >
                Rəsmi Məqalələr
              </Button>
              <Button
                variant={filter === "student-article" ? "default" : "outline"}
                onClick={() => setFilter("student-article")}
              >
                Şagird Məqalələri
              </Button>
            </div>

            <h2 className="text-2xl font-bold mb-4">
              {filter === "all"
                ? "Bütün Məqalələr"
                : filter === "official-news"
                  ? "Rəsmi Xəbərlər"
                  : filter === "official-article"
                    ? "Rəsmi Məqalələr"
                    : "Şagird Məqalələri"}
            </h2>
            <div className="space-y-4">
              {filteredArticles.map((article) => (
                <Card key={article.id}>
                  <CardHeader>
                    <CardTitle>{article.title}</CardTitle>
                    <CardDescription>
                      {article.author} • {article.date} •{" "}
                      {article.category === "official-news"
                        ? "Rəsmi Xəbər"
                        : article.category === "official-article"
                          ? "Rəsmi Məqalə"
                          : "Şagird Məqaləsi"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{article.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
