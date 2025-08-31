"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="pt-32 pb-20 px-4">
      <div className="container mx-auto text-center max-w-4xl">
        <div className="flex justify-center mb-12">
          <Image
            src="/logo.png"
            alt="Kamal Drissi El-bouzaidi Logo"
            width={400}
            height={400}
            className="object-contain"
            priority
          />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
          Développeur <span className="text-accent">Full Stack</span> Passionné
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto">
          Je conçois et développe des applications web modernes et performantes avec{" "}
          <span className="text-accent font-semibold">React.js</span>,{" "}
          <span className="text-accent font-semibold">Node.js</span>, et{" "}
          <span className="text-accent font-semibold">MongoDB</span>
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button onClick={scrollToContact} size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Discutons de votre projet
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
