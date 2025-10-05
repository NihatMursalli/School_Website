"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X, User, LogOut } from "lucide-react"
import { getCurrentUser, setCurrentUser } from "@/lib/db"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [userName, setUserName] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const user = getCurrentUser()
    if (user) {
      setIsLoggedIn(true)
      setUserName(user.name)
    }
  }, [])

  const handleLogout = () => {
    setCurrentUser(null)
    setIsLoggedIn(false)
    setUserName("")
    window.location.href = "/"
  }

  const navItems = [
    { href: "/", label: "Ana Səhifə" },
    { href: "/about", label: "Haqqımızda" },
    { href: "/news", label: "Xəbərlər" },
    { href: "/contact", label: "Əlaqə" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo_175-A8G2WlQaTuj9YQqgEGpKQ5OveSNNMa.png"
              alt="175 Nömrəli Məktəb Loqosu"
              width={40}
              height={40}
              className="rounded-lg sm:w-[50px] sm:h-[50px]"
            />
            <div className="hidden sm:block">
              <h1 className="text-xl sm:text-2xl font-bold text-primary">175 Nömrəli Məktəb</h1>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">School NO.175</p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground hover:text-primary transition-all duration-200 px-3 py-2 rounded-md hover:bg-muted hover-lift"
              >
                {item.label}
              </Link>
            ))}
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-all duration-200 px-3 py-2 rounded-md hover:bg-muted hover-lift"
                >
                  <User size={16} />
                  <span className="max-w-[100px] truncate">{userName}</span>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-foreground hover:text-primary hover:bg-muted hover-lift"
                >
                  <LogOut size={16} />
                </Button>
              </div>
            ) : (
              <Link href="/login">
                <Button
                  variant="default"
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 hover-lift"
                >
                  Daxil Ol
                </Button>
              </Link>
            )}
          </nav>

          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-foreground hover:text-primary hover:bg-muted p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>

        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border bg-white/95 backdrop-blur-sm">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-foreground hover:text-primary transition-all duration-200 px-4 py-3 rounded-md hover:bg-muted"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-border my-2"></div>
              {isLoggedIn ? (
                <>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-3 text-sm font-medium text-foreground hover:text-primary transition-all duration-200 px-4 py-3 rounded-md hover:bg-muted"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User size={18} />
                    {userName}
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      handleLogout()
                      setIsMenuOpen(false)
                    }}
                    className="justify-start text-foreground hover:text-primary hover:bg-muted mx-4 my-1"
                  >
                    <LogOut size={18} className="mr-3" />
                    Çıxış
                  </Button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="text-sm font-medium text-primary hover:text-primary/80 transition-all duration-200 px-4 py-3 rounded-md hover:bg-muted font-semibold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Daxil Ol
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
