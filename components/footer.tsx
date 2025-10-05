import Link from "next/link"
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* School Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">175 Nömrəli Məktəb</h3>
            <p className="text-sm opacity-90 mb-4">
              Keyfiyyətli təhsil və şagird inkişafı bizim əsas prioritetimizdir.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-accent transition-colors">
                <Facebook size={20} />
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                <Youtube size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Sürətli Keçidlər</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  Haqqımızda
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-accent transition-colors">
                  Xəbərlər və Məqalələr
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Əlaqə
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Əlaqə Məlumatları</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Bakı şəhəri, Nəsimi rayonu</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+994 12 555-0175</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@mekteb175.edu.az</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-4 text-center text-sm opacity-90">
          <p>&copy; 2024 175 Nömrəli Məktəb. Bütün hüquqlar qorunur.</p>
        </div>
      </div>
    </footer>
  )
}
