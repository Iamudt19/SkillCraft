import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Header */}
          <div className="mb-12">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">About Us</p>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 text-balance">
              We design with purpose.
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Minimal Studio is a digital design studio focused on creating beautiful, user-centered experiences. We
              believe that great design is invisible—it works so well that people barely notice it.
            </p>
          </div>

          {/* Content sections */}
          <div className="space-y-12 mb-12">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Philosophy</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We start with a simple principle: every element should serve a purpose. No decoration, no clutter—just
                clean, functional design that delights users. We focus on understanding the problem before jumping to
                solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our approach combines strategic thinking with meticulous execution. We collaborate closely with our
                clients to ensure that every design decision aligns with their goals and resonates with their audience.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Process</h2>
              <div className="space-y-4">
                {["Discovery", "Strategy", "Design", "Development", "Testing", "Launch"].map((step, idx) => (
                  <div key={step} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{step}</h3>
                      <p className="text-muted-foreground text-sm">
                        Dedicated phase focused on creating the best possible outcome
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Team</h2>
              <p className="text-muted-foreground leading-relaxed">
                We're a small, dedicated team of designers, developers, and strategists passionate about creating
                meaningful digital experiences. Each team member brings unique expertise and shares our commitment to
                excellence.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center pt-12 border-t border-border">
            <h3 className="text-2xl font-bold text-foreground mb-4">Ready to work together?</h3>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
