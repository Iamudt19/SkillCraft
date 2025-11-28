import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Featured } from "@/components/featured"
import { Services } from "@/components/services"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Featured />
      <Services />
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/10 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">Ready to build?</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
            Start Your Portfolio with Dino
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Create a beautiful, personalized portfolio in minutes. No design experience needed.
          </p>
          <Link
            href="/builder"
            className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            Create Your Portfolio
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  )
}
