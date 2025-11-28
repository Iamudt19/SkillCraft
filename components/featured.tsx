export function Featured() {
  const projects = [
    {
      title: "Portfolio Platform",
      description:
        "A modern portfolio platform for creative professionals to showcase their work with elegant animations and smooth interactions.",
      category: "Web Design",
      image: "/modern-portfolio-website.png",
    },
    {
      title: "Dashboard Experience",
      description:
        "An intuitive analytics dashboard with clean data visualization, real-time updates, and a focus on user clarity.",
      category: "Product Design",
      image: "/analytics-dashboard.png",
    },
    {
      title: "Mobile Application",
      description:
        "A thoughtfully designed mobile app that prioritizes user experience with minimal distractions and clear navigation.",
      category: "App Design",
      image: "/minimal-mobile-app.jpg",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">Featured Work</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Recent Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of recent work that demonstrates our commitment to clean, minimal design and excellent user
            experiences.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group cursor-pointer animate-fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="mb-4 overflow-hidden rounded-lg bg-card border border-border">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-2">{project.category}</p>
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
