"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        toast({
          title: "Mesaj göndərildi",
          description: "Mesajınız uğurla göndərildi. Tezliklə sizinlə əlaqə saxlayacağıq.",
        })
        e.currentTarget.reset()
      } else {
        throw new Error("Failed to send message")
      }
    } catch (error) {
      toast({
        title: "Xəta baş verdi",
        description: "Mesaj göndərilmədi. Zəhmət olmasa yenidən cəhd edin.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">Bizimlə Əlaqə</h1>
              <p className="text-xl lg:text-2xl opacity-90 text-pretty">
                Suallarınız və təklifləriniz üçün bizimlə əlaqə saxlayın
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold text-primary mb-8">Əlaqə Məlumatları</h2>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center">
                          <MapPin size={24} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">Ünvan</CardTitle>
                          <CardDescription>Məktəbimizin yerləşdiyi ünvan</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Bakı şəhəri, Nəsimi rayonu
                        <br />
                        Azadlıq prospekti 175
                        <br />
                        AZ1000, Azərbaycan
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center">
                          <Phone size={24} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">Telefon</CardTitle>
                          <CardDescription>Bizimlə telefon vasitəsilə əlaqə</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-muted-foreground">
                          <strong>Əsas nömrə:</strong> +994 12 555-0175
                        </p>
                        <p className="text-muted-foreground">
                          <strong>Direktor:</strong> +994 12 555-0101
                        </p>
                        <p className="text-muted-foreground">
                          <strong>Qəbul:</strong> +994 12 555-0100
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center">
                          <Mail size={24} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">E-poçt</CardTitle>
                          <CardDescription>Elektron poçt vasitəsilə əlaqə</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-muted-foreground">
                          <strong>Ümumi:</strong> info@mekteb175.edu.az
                        </p>
                        <p className="text-muted-foreground">
                          <strong>Direktor:</strong> direktor@mekteb175.edu.az
                        </p>
                        <p className="text-muted-foreground">
                          <strong>Qəbul:</strong> qebul@mekteb175.edu.az
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center">
                          <Clock size={24} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">İş Saatları</CardTitle>
                          <CardDescription>Məktəbin iş vaxtı</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-muted-foreground">
                          <strong>Bazar ertəsi - Cümə:</strong> 08:00 - 17:00
                        </p>
                        <p className="text-muted-foreground">
                          <strong>Şənbə:</strong> 09:00 - 14:00
                        </p>
                        <p className="text-muted-foreground">
                          <strong>Bazar:</strong> Bağlı
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold text-primary mb-8">Mesaj Göndərin</h2>

                <Card>
                  <CardHeader>
                    <CardTitle>Əlaqə Formu</CardTitle>
                    <CardDescription>
                      Suallarınızı və təkliflərinizi bizə göndərin. Tezliklə cavab verəcəyik.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Ad və Soyad *</Label>
                          <Input id="name" name="name" placeholder="Adınızı daxil edin" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">E-poçt *</Label>
                          <Input id="email" name="email" type="email" placeholder="email@example.com" required />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Telefon</Label>
                          <Input id="phone" name="phone" type="tel" placeholder="+994 XX XXX XX XX" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="subject">Mövzu *</Label>
                          <Input id="subject" name="subject" placeholder="Mesajın mövzusu" required />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Mesaj *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Mesajınızı buraya yazın..."
                          rows={6}
                          required
                        />
                      </div>

                      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? (
                          "Göndərilir..."
                        ) : (
                          <>
                            <Send size={16} className="mr-2" />
                            Mesaj Göndər
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-primary mb-4">Məktəbimizin Yerləşdiyi Yer</h2>
              <p className="text-lg text-muted-foreground">
                Bakı şəhərinin mərkəzində yerləşən məktəbimizə rahatlıqla gələ bilərsiniz
              </p>
            </div>

            <div className="bg-card rounded-lg p-8 text-center">
              <div className="bg-muted rounded-lg h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={48} className="text-accent mx-auto mb-4" />
                  <p className="text-lg font-semibold text-primary">Xəritə</p>
                  <p className="text-muted-foreground">
                    Bakı şəhəri, Nəsimi rayonu
                    <br />
                    Azadlıq prospekti 175
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
