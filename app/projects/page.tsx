import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function Projects() {
  const allProjects = [
    {
      title: "Portfolio Platform",
      category: "Web Design",
      description: "A modern portfolio platform for creative professionals",
      image: "/modern-portfolio.jpg",
    },
    {
      title: "Dashboard Experience",
      category: "Product Design",
      description: "An intuitive analytics dashboard with clean data visualization",
      image: "/analytics-dashboard.png",
    },
    {
      title: "Mobile Application",
      category: "App Design",
      description: "A thoughtfully designed mobile app with clear navigation",
      image: "/mobile-app-showcase.png",
    },
    {
      title: "E-commerce Platform",
      category: "Web Design",
      description: "An elegant online store with seamless shopping experience",
      image: "/ecommerce-store.png",
    },
    {
      title: "SaaS Landing Page",
      category: "Web Design",
      description: "A conversion-focused landing page for a productivity app",
      image: "/saas-landing-page.png",
    },
    {
      title: "Design System",
      category: "Design System",
      description: "A comprehensive design system for consistent UI across products",
      image: "/design-system-abstract.png",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">Our Work</p>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 text-balance">Selected Projects</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A showcase of our recent work across web design, product design, and development.
            </p>
          </div>

          {/* Projects grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects.map((project, idx) => (
              <div
                key={idx}
                className="group cursor-pointer animate-fade-in"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="mb-4 overflow-hidden rounded-lg bg-card border border-border">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-2">{project.category}</p>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
