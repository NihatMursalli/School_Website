import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import { BookOpen, Users, Award, Calendar } from "lucide-react"

export default function HomePage() {
  // Sample featured news data
  const featuredNews = [
    {
      id: 1,
      title: "Yeni Tədris İlinin Başlanması",
      excerpt: "Hörmətli valideynlər və əziz şagirdlər! 175 nömrəli məktəbdə yeni tədris ili rəsmi olaraq başladı.",
      date: "2024-09-01",
      author: "Dr. Aysel Məmmədova",
      featured: true,
    },
    {
      id: 2,
      title: "Riyaziyyat Olimpiadasında Uğur",
      excerpt: "Məktəbimizin şagirdləri respublika riyaziyyat olimpiadasında yüksək nəticələr əldə etdilər.",
      date: "2024-08-25",
      author: "Rəşad Əliyev",
      featured: true,
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-20 lg:py-32">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-balance">
                  175 Nömrəli Məktəbə Xoş Gəlmisiniz
                </h1>
                <p className="text-lg lg:text-xl leading-relaxed opacity-95 text-pretty max-w-2xl">
                  Keyfiyyətli təhsil və şagird inkişafı bizim əsas prioritetimizdir. Gələcəyin liderlərini birlikdə
                  yetişdiririk.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                  >
                    <Link href="/about">Haqqımızda Ətraflı</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-white text-white hover:bg-white hover:text-primary bg-transparent font-semibold"
                  >
                    <Link href="/contact">Əlaqə Saxlayın</Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <Image
                  src="/modern-school-students.png"
                  alt="175 Nömrəli Məktəb Binası"
                  width={600}
                  height={400}
                  className="rounded-xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
              <div className="text-center space-y-4">
                <div className="bg-accent text-accent-foreground w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <Users size={36} />
                </div>
                <h3 className="text-4xl font-bold text-primary">500+</h3>
                <p className="text-muted-foreground font-medium">Şagird</p>
              </div>
              <div className="text-center space-y-4">
                <div className="bg-accent text-accent-foreground w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <BookOpen size={36} />
                </div>
                <h3 className="text-4xl font-bold text-primary">50+</h3>
                <p className="text-muted-foreground font-medium">Müəllim</p>
              </div>
              <div className="text-center space-y-4">
                <div className="bg-accent text-accent-foreground w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <Award size={36} />
                </div>
                <h3 className="text-4xl font-bold text-primary">25+</h3>
                <p className="text-muted-foreground font-medium">İl Təcrübə</p>
              </div>
              <div className="text-center space-y-4">
                <div className="bg-accent text-accent-foreground w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <Calendar size={36} />
                </div>
                <h3 className="text-4xl font-bold text-primary">100+</h3>
                <p className="text-muted-foreground font-medium">Tədbirlər</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured News */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-primary">Son Xəbərlər</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Məktəbimizdə baş verən ən son hadisələr və yeniliklər haqqında məlumat alın
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {featuredNews.map((news) => (
                <Card key={news.id} className="hover:shadow-xl transition-all duration-300 border-0 shadow-md">
                  <CardHeader className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="bg-accent/10 text-accent-foreground font-medium">
                        Xəbər
                      </Badge>
                      <span className="text-sm text-muted-foreground font-medium">{news.date}</span>
                    </div>
                    <CardTitle className="text-xl leading-tight">{news.title}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">Müəllif: {news.author}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">{news.excerpt}</p>
                    <Button asChild variant="outline" size="sm" className="font-medium bg-transparent">
                      <Link href={`/news/${news.id}`}>Ətraflı Oxu</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
              >
                <Link href="/news">Bütün Xəbərləri Gör</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-primary">Sürətli Keçidlər</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center hover:shadow-xl transition-all duration-300 border-0 shadow-md">
                <CardHeader className="space-y-6">
                  <div className="bg-accent text-accent-foreground w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                    <Users size={36} />
                  </div>
                  <CardTitle className="text-xl">Haqqımızda</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    Məktəbimizin tarixi, missiyası və kollektivimiz haqqında ətraflı məlumat
                  </p>
                  <Button asChild variant="outline" className="font-medium bg-transparent">
                    <Link href="/about">Ətraflı</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-all duration-300 border-0 shadow-md">
                <CardHeader className="space-y-6">
                  <div className="bg-accent text-accent-foreground w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                    <BookOpen size={36} />
                  </div>
                  <CardTitle className="text-xl">Xəbərlər</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    Məktəb həyatından xəbərlər, tədbirlər və şagird məqalələri
                  </p>
                  <Button asChild variant="outline" className="font-medium bg-transparent">
                    <Link href="/news">Oxu</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-all duration-300 border-0 shadow-md">
                <CardHeader className="space-y-6">
                  <div className="bg-accent text-accent-foreground w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                    <Calendar size={36} />
                  </div>
                  <CardTitle className="text-xl">Əlaqə</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">Bizimlə əlaqə saxlayın və suallarınızı verin</p>
                  <Button asChild variant="outline" className="font-medium bg-transparent">
                    <Link href="/contact">Əlaqə</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
