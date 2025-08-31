import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Plateforme e-commerce complète avec gestion des produits, panier d'achat, et système de paiement intégré.",
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "Stripe"],
      image: "/modern-ecommerce-interface.png",
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Task Management App",
      description: "Application de gestion de tâches collaborative avec authentification utilisateur et temps réel.",
      technologies: ["React.js", "Socket.io", "Node.js", "MongoDB"],
      image: "/task-management-dashboard.png",
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Portfolio Website",
      description: "Site portfolio responsive avec interface moderne et animations fluides.",
      technologies: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion"],
      image: "/modern-portfolio-website.png",
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "API REST Blog",
      description: "API REST complète pour un système de blog avec authentification JWT et gestion des rôles.",
      technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "Bcrypt"],
      image: "/api-documentation-interface.png",
      liveUrl: "#",
      githubUrl: "#",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Mes Projets</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Découvrez une sélection de mes réalisations qui démontrent mes compétences en développement Full Stack et ma
            capacité à créer des solutions complètes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-all duration-300 group">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-foreground">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-pretty">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="secondary" className="bg-accent/10 text-accent">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Voir le projet
                  </Button>
                  <Button size="sm" variant="outline" className="border-border hover:bg-muted bg-transparent">
                    <Github className="h-4 w-4 mr-2" />
                    Code source
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
