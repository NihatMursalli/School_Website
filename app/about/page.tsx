import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Mail, Phone, GraduationCap, Users, Award, BookOpen } from "lucide-react"

export default function AboutPage() {
  // Sample staff data (in real app, this would come from database)
  const staffMembers = [
    {
      id: 1,
      name: "Dr. Aysel Məmmədova",
      position: "Direktor",
      photo: "/placeholder.svg?height=200&width=200",
      bio: "Təhsil sahəsində 25 illik təcrübəyə malik olan Dr. Məmmədova məktəbimizin inkişafında böyük rol oynayır.",
      email: "direktor@mekteb175.edu.az",
      phone: "+994 12 555-0101",
    },
    {
      id: 2,
      name: "Rəşad Əliyev",
      position: "Müəllim - Riyaziyyat",
      photo: "/placeholder.svg?height=200&width=200",
      bio: "Riyaziyyat müəllimi kimi 15 illik təcrübəyə malikdir və şagirdlərimizin olimpiada nailiyyətlərində böyük payı var.",
      email: "resad.aliyev@mekteb175.edu.az",
      phone: "+994 12 555-0102",
    },
    {
      id: 3,
      name: "Gülnar Həsənova",
      position: "Müəllim - Azərbaycan dili",
      photo: "/placeholder.svg?height=200&width=200",
      bio: "Ana dili müəllimi olaraq şagirdlərimizin dil bacarıqlarının inkişafında əvəzsiz rol oynayır.",
      email: "gulnar.hasanova@mekteb175.edu.az",
      phone: "+994 12 555-0103",
    },
    {
      id: 4,
      name: "Elçin Qasımov",
      position: "Müəllim - İnformatika",
      photo: "/placeholder.svg?height=200&width=200",
      bio: "İnformatika və kompüter texnologiyaları sahəsində mütəxəssis, şagirdlərimizi müasir texnologiyalarla tanış edir.",
      email: "elchin.gasimov@mekteb175.edu.az",
      phone: "+994 12 555-0104",
    },
    {
      id: 5,
      name: "Səbinə Məhərrəmova",
      position: "Psixoloq",
      photo: "/placeholder.svg?height=200&width=200",
      bio: "Məktəb psixoloqu olaraq şagirdlərimizin şəxsiyyət inkişafında dəstək göstərir.",
      email: "sebine.meherremova@mekteb175.edu.az",
      phone: "+994 12 555-0105",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">Haqqımızda</h1>
              <p className="text-xl lg:text-2xl opacity-90 text-pretty">
                175 nömrəli məktəbimizin tarixi, missiyası və dəyərləri haqqında ətraflı məlumat
              </p>
            </div>
          </div>
        </section>

        {/* School History & Mission */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">Məktəbimizin Tarixi</h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  175 nömrəli məktəb 1999-cu ildə təsis edilib və o vaxtdan bəri Bakı şəhərinin ən nüfuzlu təhsil
                  müəssisələrindən biri kimi fəaliyyət göstərir. 25 illik təcrübə ərzində minlərlə şagirdi həyata
                  hazırlamışıq.
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Məktəbimiz müasir təhsil standartlarına uyğun olaraq şagirdlərin intellektual, mənəvi və fiziki
                  inkişafına yönəlmiş fəaliyyət göstərir. Hər bir şagirdin fərdi qabiliyyətlərini aşkar etmək və inkişaf
                  etdirmək bizim əsas məqsədimizdir.
                </p>
              </div>
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=400&width=600&text=School+Building"
                  alt="175 Nömrəli Məktəb Binası"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>

            {/* Mission & Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <Card className="text-center">
                <CardHeader>
                  <div className="bg-accent text-accent-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <GraduationCap size={32} />
                  </div>
                  <CardTitle className="text-xl">Missiyamız</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Keyfiyyətli təhsil verərək gələcəyin mütəxəssislərini və vətəndaşlarını yetişdirmək
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="bg-accent text-accent-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users size={32} />
                  </div>
                  <CardTitle className="text-xl">Dəyərlərimiz</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Ədalət, hörmət, məsuliyyət və daimi inkişaf bizim əsas dəyərlərimizdir
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="bg-accent text-accent-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award size={32} />
                  </div>
                  <CardTitle className="text-xl">Məqsədimiz</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Hər bir şagirdin potensialını maksimum dərəcədə reallaşdırmaq və uğura çatdırmaq
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Staff Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Kollektivimiz</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Təcrübəli və peşəkar müəllimlərimiz şagirdlərimizin uğuru üçün əllərindən gələni edirlər
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {staffMembers.map((staff) => (
                <Card key={staff.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <div className="relative w-32 h-32 mx-auto mb-4">
                      <Image
                        src={staff.photo || "/placeholder.svg"}
                        alt={staff.name}
                        width={128}
                        height={128}
                        className="rounded-full object-cover border-4 border-accent"
                      />
                    </div>
                    <CardTitle className="text-xl">{staff.name}</CardTitle>
                    <CardDescription>
                      <Badge variant="secondary" className="mt-2">
                        {staff.position}
                      </Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{staff.bio}</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail size={16} className="text-accent" />
                        <a href={`mailto:${staff.email}`} className="text-primary hover:text-accent transition-colors">
                          {staff.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone size={16} className="text-accent" />
                        <a href={`tel:${staff.phone}`} className="text-primary hover:text-accent transition-colors">
                          {staff.phone}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Nailiyyətlərimiz</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                İllərin təcrübəsi və şagirdlərimizin uğurları bizim qürur mənbəyimizdir
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-accent text-accent-foreground w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen size={40} />
                </div>
                <h3 className="text-4xl font-bold text-primary mb-2">95%</h3>
                <p className="text-muted-foreground">Universitetə Qəbul Nisbəti</p>
              </div>
              <div className="text-center">
                <div className="bg-accent text-accent-foreground w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award size={40} />
                </div>
                <h3 className="text-4xl font-bold text-primary mb-2">150+</h3>
                <p className="text-muted-foreground">Olimpiada Mükafatları</p>
              </div>
              <div className="text-center">
                <div className="bg-accent text-accent-foreground w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users size={40} />
                </div>
                <h3 className="text-4xl font-bold text-primary mb-2">2500+</h3>
                <p className="text-muted-foreground">Məzun Şagird</p>
              </div>
              <div className="text-center">
                <div className="bg-accent text-accent-foreground w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap size={40} />
                </div>
                <h3 className="text-4xl font-bold text-primary mb-2">25</h3>
                <p className="text-muted-foreground">İl Təcrübə</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Bizimlə Əlaqə Saxlayın</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Məktəbimiz haqqında əlavə suallarınız varsa, bizimlə əlaqə saxlamaqdan çəkinməyin
            </p>
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/contact">Əlaqə Formu</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
