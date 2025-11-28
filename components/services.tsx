export function Services() {
  const services = [
    {
      icon: "✨",
      title: "Web Design",
      description: "Crafting beautiful, user-focused digital experiences that engage and convert.",
    },
    {
      icon: "⚡",
      title: "Development",
      description: "Building fast, responsive, and scalable web applications with modern technologies.",
    },
    {
      icon: "🎯",
      title: "UX Strategy",
      description: "Strategic planning to ensure every design decision serves your business goals.",
    },
    {
      icon: "🔍",
      title: "Optimization",
      description: "Continuous improvement through testing, analytics, and user feedback.",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">Our Expertise</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">Services</h2>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg border border-border hover:border-accent bg-card/50 hover:bg-card transition-all duration-300 group animate-fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
