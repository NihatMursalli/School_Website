"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"
import Link from "next/link"
import { Calendar, User, Search, Newspaper, BookOpen } from "lucide-react"

export default function NewsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  // Sample news data (in real app, this would come from database via API)
  const newsArticles = [
    {
      id: 1,
      title: "Yeni Tədris İlinin Başlanması",
      content:
        "Hörmətli valideynlər və əziz şagirdlər! 175 nömrəli məktəbdə yeni tədris ili rəsmi olaraq başladı. Bu il bizləri çoxlu yeniliklər və maraqlı layihələr gözləyir. Bütün şagirdlərimizi uğurlu tədris ilinə dəvət edirik.",
      excerpt: "Hörmətli valideynlər və əziz şagirdlər! 175 nömrəli məktəbdə yeni tədris ili rəsmi olaraq başladı.",
      author: "Dr. Aysel Məmmədova",
      author_type: "staff",
      image_url: "/placeholder.svg?height=300&width=500&text=New+Academic+Year",
      is_published: true,
      is_featured: true,
      created_at: "2024-09-01",
    },
    {
      id: 2,
      title: "Riyaziyyat Olimpiadasında Uğur",
      content:
        "Məktəbimizin şagirdləri respublika riyaziyyat olimpiadasında yüksək nəticələr əldə etdilər. 9-cu sinif şagirdi Əli Məmmədov I yer, 10-cu sinif şagirdi Leyla Həsənova isə II yer tutdu.",
      excerpt: "Məktəbimizin şagirdləri respublika riyaziyyat olimpiadasında yüksək nəticələr əldə etdilər.",
      author: "Rəşad Əliyev",
      author_type: "staff",
      image_url: "/placeholder.svg?height=300&width=500&text=Math+Olympiad",
      is_published: true,
      is_featured: true,
      created_at: "2024-08-25",
    },
    {
      id: 3,
      title: "Kitab Oxuma Həftəsi",
      content:
        "Bu həftə məktəbimizdə Kitab Oxuma Həftəsi keçirilir. Şagirdlərimiz sevimli kitabları haqqında təqdimatlar hazırlayıb, müəlliflərlə görüşlər təşkil edilib. Kitab oxumaq bizim gələcəyimizdir!",
      excerpt:
        "Bu həftə məktəbimizdə Kitab Oxuma Həftəsi keçirilir. Şagirdlərimiz sevimli kitabları haqqında təqdimatlar hazırlayıb.",
      author: "Nigar Əhmədova",
      author_type: "student",
      image_url: "/placeholder.svg?height=300&width=500&text=Reading+Week",
      is_published: true,
      is_featured: false,
      created_at: "2024-08-20",
    },
    {
      id: 4,
      title: "Elm Festivalı 2024",
      content:
        "Məktəbimizdə keçirilən Elm Festivalında şagirdlər öz elmi layihələrini təqdim etdilər. Fizika, kimya və biologiya sahələrində hazırlanmış layihələr böyük maraq doğurdu.",
      excerpt: "Məktəbimizdə keçirilən Elm Festivalında şagirdlər öz elmi layihələrini təqdim etdilər.",
      author: "Elçin Qasımov",
      author_type: "staff",
      image_url: "/placeholder.svg?height=300&width=500&text=Science+Festival",
      is_published: true,
      is_featured: false,
      created_at: "2024-08-15",
    },
    {
      id: 5,
      title: "Yaz Tətilinə Hazırlıq",
      content:
        "Yaz tətili yaxınlaşır və biz şagirdlərimiz üçün maraqlı yay düşərgələri və fəaliyyətlər planlaşdırırıq. Ətraflı məlumat üçün məktəb administrasiyası ilə əlaqə saxlayın.",
      excerpt:
        "Yaz tətili yaxınlaşır və biz şagirdlərimiz üçün maraqlı yay düşərgələri və fəaliyyətlər planlaşdırırıq.",
      author: "Səbinə Məhərrəmova",
      author_type: "staff",
      image_url: "/placeholder.svg?height=300&width=500&text=Summer+Preparation",
      is_published: true,
      is_featured: false,
      created_at: "2024-08-10",
    },
  ]

  const newsItems = newsArticles.filter((article) => article.author_type === "staff")
  const studentArticles = newsArticles.filter((article) => article.author_type === "student")

  const featuredNews = newsItems.filter((article) => article.is_featured)
  const featuredArticles = studentArticles.filter((article) => article.is_featured)

  const filterBySearch = (items: typeof newsArticles) => {
    if (!searchTerm) return items
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.content.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-12 sm:py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto fade-in">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-balance">
                Xəbərlər və Məqalələr
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl opacity-90 text-pretty">
                Məktəb həyatından son xəbərlər, tədbirlər və şagird məqalələri
              </p>
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section className="py-6 sm:py-8 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                  size={20}
                />
                <Input
                  placeholder="Xəbərlərdə axtarış..."
                  className="pl-10 hover-lift"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-8 sm:py-16">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="news" className="w-full">
              <div className="flex justify-center mb-8">
                <TabsList className="grid w-full max-w-md grid-cols-2 hover-lift">
                  <TabsTrigger value="news" className="flex items-center gap-2">
                    <Newspaper size={16} />
                    <span className="hidden sm:inline">Rəsmi Xəbərlər</span>
                    <span className="sm:hidden">Xəbərlər</span>
                  </TabsTrigger>
                  <TabsTrigger value="articles" className="flex items-center gap-2">
                    <BookOpen size={16} />
                    <span className="hidden sm:inline">Şagird Məqalələri</span>
                    <span className="sm:hidden">Məqalələr</span>
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="news" className="fade-in">
                {/* Featured News */}
                {featuredNews.length > 0 && (
                  <div className="mb-12">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4">
                        Seçilmiş Xəbərlər
                      </h2>
                      <p className="text-base sm:text-lg text-muted-foreground">Ən vacib və aktual xəbərlərimiz</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                      {filterBySearch(featuredNews).map((article) => (
                        <Card
                          key={article.id}
                          className="hover:shadow-lg transition-all duration-300 overflow-hidden hover-lift"
                        >
                          <div className="relative h-40 sm:h-48">
                            <Image
                              src={article.image_url || "/placeholder.svg"}
                              alt={article.title}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-accent text-accent-foreground">Seçilmiş</Badge>
                            </div>
                          </div>
                          <CardHeader className="p-4 sm:p-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm text-muted-foreground mb-2 gap-2">
                              <div className="flex items-center gap-2">
                                <User size={16} />
                                <span className="truncate">{article.author}</span>
                                <Badge variant="outline" className="text-xs">
                                  Müəllim
                                </Badge>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar size={16} />
                                <span>{new Date(article.created_at).toLocaleDateString("az-AZ")}</span>
                              </div>
                            </div>
                            <CardTitle className="text-lg sm:text-xl hover:text-primary transition-colors">
                              <Link href={`/news/${article.id}`}>{article.title}</Link>
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 sm:p-6 pt-0">
                            <p className="text-muted-foreground mb-4 leading-relaxed text-sm sm:text-base">
                              {article.excerpt}
                            </p>
                            <Button asChild variant="outline" className="hover-lift bg-transparent">
                              <Link href={`/news/${article.id}`}>Ətraflı Oxu</Link>
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* All News */}
                <div>
                  <div className="text-center mb-8">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4">Bütün Xəbərlər</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {filterBySearch(newsItems.filter((item) => !item.is_featured)).map((article) => (
                      <Card
                        key={article.id}
                        className="hover:shadow-lg transition-all duration-300 overflow-hidden hover-lift"
                      >
                        <div className="relative h-32 sm:h-40">
                          <Image
                            src={article.image_url || "/placeholder.svg"}
                            alt={article.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <CardHeader className="p-3 sm:p-4">
                          <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground mb-2">
                            <div className="flex items-center gap-2">
                              <User size={14} />
                              <span className="truncate max-w-[100px]">{article.author}</span>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              Müəllim
                            </Badge>
                          </div>
                          <CardTitle className="text-sm sm:text-lg hover:text-primary transition-colors line-clamp-2">
                            <Link href={`/news/${article.id}`}>{article.title}</Link>
                          </CardTitle>
                          <CardDescription className="text-xs flex items-center gap-1">
                            <Calendar size={12} />
                            {new Date(article.created_at).toLocaleDateString("az-AZ")}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-3 sm:p-4 pt-0">
                          <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 leading-relaxed line-clamp-3">
                            {article.excerpt}
                          </p>
                          <Button asChild variant="outline" size="sm" className="w-full hover-lift bg-transparent">
                            <Link href={`/news/${article.id}`}>Ətraflı Oxu</Link>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="articles" className="fade-in">
                {/* Featured Articles */}
                {featuredArticles.length > 0 && (
                  <div className="mb-12">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4">
                        Seçilmiş Məqalələr
                      </h2>
                      <p className="text-base sm:text-lg text-muted-foreground">Şagirdlərimizin ən yaxşı məqalələri</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                      {filterBySearch(featuredArticles).map((article) => (
                        <Card
                          key={article.id}
                          className="hover:shadow-lg transition-all duration-300 overflow-hidden hover-lift"
                        >
                          <div className="relative h-40 sm:h-48">
                            <Image
                              src={article.image_url || "/placeholder.svg"}
                              alt={article.title}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-accent text-accent-foreground">Seçilmiş</Badge>
                            </div>
                          </div>
                          <CardHeader className="p-4 sm:p-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm text-muted-foreground mb-2 gap-2">
                              <div className="flex items-center gap-2">
                                <User size={16} />
                                <span className="truncate">{article.author}</span>
                                <Badge variant="outline" className="text-xs">
                                  Şagird
                                </Badge>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar size={16} />
                                <span>{new Date(article.created_at).toLocaleDateString("az-AZ")}</span>
                              </div>
                            </div>
                            <CardTitle className="text-lg sm:text-xl hover:text-primary transition-colors">
                              <Link href={`/news/${article.id}`}>{article.title}</Link>
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 sm:p-6 pt-0">
                            <p className="text-muted-foreground mb-4 leading-relaxed text-sm sm:text-base">
                              {article.excerpt}
                            </p>
                            <Button asChild variant="outline" className="hover-lift bg-transparent">
                              <Link href={`/news/${article.id}`}>Ətraflı Oxu</Link>
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* All Student Articles */}
                <div>
                  <div className="text-center mb-8">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4">Şagird Məqalələri</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {filterBySearch(studentArticles.filter((item) => !item.is_featured)).map((article) => (
                      <Card
                        key={article.id}
                        className="hover:shadow-lg transition-all duration-300 overflow-hidden hover-lift"
                      >
                        <div className="relative h-32 sm:h-40">
                          <Image
                            src={article.image_url || "/placeholder.svg"}
                            alt={article.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <CardHeader className="p-3 sm:p-4">
                          <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground mb-2">
                            <div className="flex items-center gap-2">
                              <User size={14} />
                              <span className="truncate max-w-[100px]">{article.author}</span>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              Şagird
                            </Badge>
                          </div>
                          <CardTitle className="text-sm sm:text-lg hover:text-primary transition-colors line-clamp-2">
                            <Link href={`/news/${article.id}`}>{article.title}</Link>
                          </CardTitle>
                          <CardDescription className="text-xs flex items-center gap-1">
                            <Calendar size={12} />
                            {new Date(article.created_at).toLocaleDateString("az-AZ")}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-3 sm:p-4 pt-0">
                          <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 leading-relaxed line-clamp-3">
                            {article.excerpt}
                          </p>
                          <Button asChild variant="outline" size="sm" className="w-full hover-lift bg-transparent">
                            <Link href={`/news/${article.id}`}>Ətraflı Oxu</Link>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            {/* Load More Button */}
            <div className="text-center mt-8 sm:mt-12">
              <Button variant="outline" size="lg" className="hover-lift pulse-on-hover bg-transparent">
                Daha Çox Yüklə
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
