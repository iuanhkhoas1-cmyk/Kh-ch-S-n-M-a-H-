"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <h1
              className="text-2xl lg:text-3xl font-serif font-bold tracking-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              GRAND LUXURY
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-medium hover:text-secondary transition-colors">
              Trang Chủ
            </a>
            <a href="#rooms" className="text-sm font-medium hover:text-secondary transition-colors">
              Phòng
            </a>
            <a href="#services" className="text-sm font-medium hover:text-secondary transition-colors">
              Dịch Vụ
            </a>
            <a href="#contact" className="text-sm font-medium hover:text-secondary transition-colors">
              Liên Hệ
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              <Phone className="w-4 h-4 mr-2" />
              Đặt Phòng Ngay
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <a href="#home" className="text-sm font-medium hover:text-secondary transition-colors">
                Trang Chủ
              </a>
              <a href="#rooms" className="text-sm font-medium hover:text-secondary transition-colors">
                Phòng
              </a>
              <a href="#services" className="text-sm font-medium hover:text-secondary transition-colors">
                Dịch Vụ
              </a>
              <a href="#contact" className="text-sm font-medium hover:text-secondary transition-colors">
                Liên Hệ
              </a>
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground w-full">
                <Phone className="w-4 h-4 mr-2" />
                Đặt Phòng Ngay
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
