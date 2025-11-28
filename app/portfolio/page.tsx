"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { usePortfolioData } from "@/hooks/use-portfolio-data"
import Link from "next/link"
import { GithubIcon, LinkedinIcon, TwitterIcon, GlobeIcon, MailIcon, MapPinIcon, Edit2Icon } from "@/components/icons"

export default function PortfolioPage() {
  const { portfolio, isLoaded } = usePortfolioData()

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-muted-foreground">Loading portfolio...</p>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-72 h-72 bg-muted/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">Welcome to my portfolio</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance leading-tight mb-4">
            <span className="text-foreground">{portfolio.fullName}</span>
          </h1>
          <p className="text-2xl sm:text-3xl text-muted-foreground mb-6">{portfolio.title}</p>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto mb-8 leading-relaxed">
            {portfolio.bio}
          </p>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            {portfolio.email && (
              <a
                href={`mailto:${portfolio.email}`}
                className="flex items-center justify-center gap-2 px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <MailIcon />
                <span className="hidden sm:inline">{portfolio.email}</span>
              </a>
            )}
            {portfolio.location && (
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <MapPinIcon />
                <span>{portfolio.location}</span>
              </div>
            )}
          </div>

          {/* Social Links */}
          <div className="flex gap-4 justify-center mb-12">
            {portfolio.github && (
              <a
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg hover:bg-card transition-colors"
              >
                <GithubIcon />
              </a>
            )}
            {portfolio.linkedin && (
              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg hover:bg-card transition-colors"
              >
                <LinkedinIcon />
              </a>
            )}
            {portfolio.twitter && (
              <a
                href={portfolio.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg hover:bg-card transition-colors"
              >
                <TwitterIcon />
              </a>
            )}
            {portfolio.website && (
              <a
                href={portfolio.website}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg hover:bg-card transition-colors"
              >
                <GlobeIcon />
              </a>
            )}
          </div>

          {/* Edit Button */}
          <Link
            href="/builder"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <Edit2Icon />
            Edit Portfolio
          </Link>
        </div>
      </section>

      {/* About Section */}
      {portfolio.bio && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6">About</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{portfolio.bio}</p>
          </div>
        </section>
      )}

      {/* Skills Preview */}
      {portfolio.skills.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8">Skills</h2>
            <div className="flex flex-wrap gap-3">
              {portfolio.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium hover:bg-accent/30 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
