import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Calendar, User, ArrowLeft, Share2 } from "lucide-react"
import { notFound } from "next/navigation"
import { getArticles } from "@/lib/db"

interface NewsArticlePageProps {
  params: {
    id: string
  }
}

export default function NewsArticlePage({ params }: NewsArticlePageProps) {
  const articles = getArticles()
  const article = articles.find((a) => a.id === params.id)

  if (!article) {
    notFound()
  }

  const relatedArticles = articles.filter((a) => a.id !== article.id).slice(0, 3)

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "official-news":
        return "Rəsmi Xəbər"
      case "official-article":
        return "Rəsmi Məqalə"
      case "student-article":
        return "Şagird Məqaləsi"
      default:
        return "Xəbər"
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Article Header */}
        <section className="py-8 bg-muted">
          <div className="container mx-auto px-4">
            <Button asChild variant="ghost" className="mb-6">
              <Link href="/dashboard" className="flex items-center gap-2">
                <ArrowLeft size={16} />
                Geri Qayıt
              </Link>
            </Button>

            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-4 mb-6">
                <Badge variant="secondary">{getCategoryLabel(article.category)}</Badge>
                <Badge variant="outline">{article.author}</Badge>
              </div>

              <h1 className="text-3xl lg:text-5xl font-bold text-primary mb-6 text-balance">{article.title}</h1>

              <div className="flex items-center justify-between mb-8 text-muted-foreground">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{new Date(article.date).toLocaleDateString("az-AZ")}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Share2 size={16} className="mr-2" />
                  Paylaş
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Featured Image */}
              {article.image_url && (
                <div className="relative h-64 lg:h-96 mb-8 rounded-lg overflow-hidden">
                  <Image
                    src={article.image_url || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {/* Article Body */}
              <div className="prose prose-lg max-w-none">
                <div className="text-lg leading-relaxed text-foreground whitespace-pre-line">{article.content}</div>
              </div>

              {/* Article Footer */}
              <div className="mt-12 pt-8 border-t border-border">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    Son yenilənmə: {new Date(article.date).toLocaleDateString("az-AZ")}
                  </div>
                  <Button variant="outline" size="sm">
                    <Share2 size={16} className="mr-2" />
                    Paylaş
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="py-16 bg-muted">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl lg:text-3xl font-bold text-primary mb-8">Oxşar Xəbərlər</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedArticles.map((relatedArticle) => (
                    <Card key={relatedArticle.id} className="hover:shadow-lg transition-shadow">
                      <div className="relative h-32">
                        <Image
                          src={relatedArticle.image_url || "/placeholder.svg"}
                          alt={relatedArticle.title}
                          fill
                          className="object-cover rounded-t-lg"
                        />
                      </div>
                      <CardHeader>
                        <h3 className="font-semibold text-sm line-clamp-2 hover:text-primary transition-colors">
                          <Link href={`/news/${relatedArticle.id}`}>{relatedArticle.title}</Link>
                        </h3>
                        <div className="text-xs text-muted-foreground flex items-center gap-2">
                          <Calendar size={12} />
                          {new Date(relatedArticle.date).toLocaleDateString("az-AZ")}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Button asChild variant="outline" size="sm" className="w-full bg-transparent">
                          <Link href={`/news/${relatedArticle.id}`}>Oxu</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
