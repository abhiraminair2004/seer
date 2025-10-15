"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Users, TreePine, GraduationCap, Heart } from "lucide-react"
import { useState, useEffect } from "react"

const stats = [
  {
    icon: Users,
    number: "50,000+",
    label: "Lives Impacted",
    description: "Communities empowered across India",
  },
  {
    icon: TreePine,
    number: "1,00,000+",
    label: "Trees Planted",
    description: "Contributing to environmental conservation",
  },
  {
    icon: GraduationCap,
    number: "25,000+",
    label: "Children Educated",
    description: "Quality education provided to underprivileged children",
  },
  {
    icon: Heart,
    number: "500+",
    label: "Projects Completed",
    description: "Sustainable development initiatives",
  },
]

export function ImpactSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("impact")
    if (section) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [])

  const scrollToDonate = () => {
    const donateSection = document.getElementById("donate")
    if (donateSection) {
      donateSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="impact" className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Impact So Far</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Together, we've created meaningful change across communities in India. Here's what we've achieved with your
            support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className={`text-center hover:shadow-lg transition-all duration-500 hover:scale-105 cursor-pointer ${
                isVisible ? "animate-in slide-in-from-bottom-4" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={scrollToDonate}
            >
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 hover:bg-primary/20 transition-colors">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-lg font-semibold text-foreground mb-2">{stat.label}</div>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground mb-6">
            Every donation helps us expand our reach and create more positive change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Card className="p-4 bg-white hover:shadow-md transition-shadow cursor-pointer" onClick={scrollToDonate}>
              <p className="text-sm text-muted-foreground">Tax Benefits Available</p>
              <p className="font-semibold">80G Certificate Provided</p>
            </Card>
            <Card className="p-4 bg-white hover:shadow-md transition-shadow cursor-pointer" onClick={scrollToDonate}>
              <p className="text-sm text-muted-foreground">Transparency</p>
              <p className="font-semibold">Regular Impact Reports</p>
            </Card>
            <Card className="p-4 bg-white hover:shadow-md transition-shadow cursor-pointer" onClick={scrollToDonate}>
              <p className="text-sm text-muted-foreground">Recognition</p>
              <p className="font-semibold">Donor Appreciation</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
