import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, Globe, Smartphone } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: <Code className="h-8 w-8 text-accent" />,
      title: "Frontend Moderne",
      description: "Interfaces réactives avec React.js et des designs modernes",
    },
    {
      icon: <Database className="h-8 w-8 text-accent" />,
      title: "Backend Robuste",
      description: "APIs sécurisées avec Node.js et Express.js",
    },
    {
      icon: <Globe className="h-8 w-8 text-accent" />,
      title: "Applications Complètes",
      description: "Solutions full-stack de bout en bout",
    },
    {
      icon: <Smartphone className="h-8 w-8 text-accent" />,
      title: "Responsive Design",
      description: "Expériences optimales sur tous les appareils",
    },
  ]

  return (
    <section id="about" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">À propos de moi</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Développeur Full Stack passionné avec une expertise approfondie dans la création d'applications web
            performantes. Mon expérience couvre plusieurs projets et stages où j'ai pu concevoir des solutions complètes
            et innovantes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground text-pretty">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-card rounded-lg p-8 border border-border">
          <h3 className="text-2xl font-bold text-foreground mb-4">Mon Objectif</h3>
          <p className="text-muted-foreground text-lg text-pretty">
            Collaborer avec des entreprises et des clients pour développer des solutions web innovantes et évolutives.
            Je m'engage à créer des applications qui non seulement répondent aux besoins techniques, mais offrent
            également une expérience utilisateur exceptionnelle.
          </p>
        </div>
      </div>
    </section>
  )
}
