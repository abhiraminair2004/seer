"use client"

import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  const scrollToDonate = () => {
    const donateSection = document.getElementById("donate")
    if (donateSection) {
      donateSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleContactClick = (type: string, value: string) => {
    if (type === "phone") {
      window.open(`tel:${value}`)
    } else if (type === "email") {
      window.open(`mailto:${value}`)
    }
  }

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Organization Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-6 h-6" />
              <h3 className="text-xl font-bold">SEER Bharat</h3>
            </div>
            <p className="text-primary-foreground/80 mb-4">
              Empowering communities across India through education, environmental conservation, and sustainable
              development initiatives.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>New Delhi, India</span>
              </div>
              <div
                className="flex items-center gap-2 cursor-pointer hover:text-accent transition-colors"
                onClick={() => handleContactClick("phone", "+919876543210")}
              >
                <Phone className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </div>
              <div
                className="flex items-center gap-2 cursor-pointer hover:text-accent transition-colors"
                onClick={() => handleContactClick("email", "contact@seerbharat.org")}
              >
                <Mail className="w-4 h-4" />
                <span>contact@seerbharat.org</span>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button className="p-2 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition-colors">
                <Facebook className="w-4 h-4" />
              </button>
              <button className="p-2 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition-colors">
                <Twitter className="w-4 h-4" />
              </button>
              <button className="p-2 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition-colors">
                <Instagram className="w-4 h-4" />
              </button>
              <button className="p-2 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition-colors">
                <Linkedin className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-accent transition-colors cursor-pointer">
                  About Us
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-accent transition-colors cursor-pointer">
                  Our Programs
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-accent transition-colors cursor-pointer">
                  Impact Stories
                </a>
              </li>
              <li>
                <button onClick={scrollToDonate} className="hover:text-accent transition-colors text-left">
                  Donate Now
                </button>
              </li>
              <li>
                <a href="#reports" className="hover:text-accent transition-colors cursor-pointer">
                  Annual Reports
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent transition-colors cursor-pointer">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Programs</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={scrollToDonate} className="hover:text-accent transition-colors text-left">
                  Education Initiative
                </button>
              </li>
              <li>
                <button onClick={scrollToDonate} className="hover:text-accent transition-colors text-left">
                  Environmental Conservation
                </button>
              </li>
              <li>
                <button onClick={scrollToDonate} className="hover:text-accent transition-colors text-left">
                  Community Development
                </button>
              </li>
              <li>
                <button onClick={scrollToDonate} className="hover:text-accent transition-colors text-left">
                  Women Empowerment
                </button>
              </li>
              <li>
                <button onClick={scrollToDonate} className="hover:text-accent transition-colors text-left">
                  Skill Development
                </button>
              </li>
              <li>
                <button onClick={scrollToDonate} className="hover:text-accent transition-colors text-left">
                  Healthcare Access
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-sm text-primary-foreground/80">
            © 2024 SEER Bharat. All rights reserved. | Registered under Section 12A & 80G
          </p>
        </div>
      </div>
    </footer>
  )
}
