import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-muted/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center animate-fade-in">
        {/* Subtitle */}
        <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-6">Welcome to Minimal Studio</p>

        {/* Main heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance leading-tight mb-6">
          <span className="text-foreground">Clean design.</span>
          <br />
          <span className="text-muted-foreground">Minimal approach.</span>
        </h1>

        {/* Description */}
        <p className="text-lg sm:text-xl text-muted-foreground text-balance max-w-2xl mx-auto mb-8 leading-relaxed">
          We create beautiful, user-focused digital experiences that blend elegant design with thoughtful engineering.
          Every pixel crafted with purpose.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/projects"
            className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3 border border-border rounded-lg font-medium text-foreground hover:bg-secondary transition-colors duration-300"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  )
}
