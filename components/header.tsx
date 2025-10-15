"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scrollToDonate = () => {
    const donateSection = document.getElementById("donate")
    if (donateSection) {
      donateSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Image src="/seer-bharat-logo.png" alt="SEER Bharat Logo" width={40} height={40} className="rounded" />
            <div>
              <h1 className="text-xl font-bold text-primary">SEER</h1>
              <p className="text-sm text-orange-500 font-medium">भारत</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-foreground hover:text-primary transition-colors cursor-pointer">
              About
            </a>
            <a href="#programs" className="text-foreground hover:text-primary transition-colors cursor-pointer">
              Programs
            </a>
            <a href="#news" className="text-foreground hover:text-primary transition-colors cursor-pointer">
              News
            </a>
            <a href="#gallery" className="text-foreground hover:text-primary transition-colors cursor-pointer">
              Gallery
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors cursor-pointer">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button onClick={scrollToDonate} className="bg-primary hover:bg-primary/90">
              Donate Now
            </Button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-foreground hover:text-primary"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-white">
            <nav className="flex flex-col py-4 space-y-2">
              <a
                href="#about"
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-muted transition-colors"
              >
                About
              </a>
              <a
                href="#programs"
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-muted transition-colors"
              >
                Programs
              </a>
              <a href="#news" className="px-4 py-2 text-foreground hover:text-primary hover:bg-muted transition-colors">
                News
              </a>
              <a
                href="#gallery"
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-muted transition-colors"
              >
                Gallery
              </a>
              <a
                href="#contact"
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-muted transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
