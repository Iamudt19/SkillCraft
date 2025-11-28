"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PortfolioForm } from "@/components/portfolio-form"
import { PortfolioPreviewModal } from "@/components/portfolio-preview-modal"
import { PortfolioSettings } from "@/components/portfolio-settings"
import { usePortfolioData } from "@/hooks/use-portfolio-data"
import Link from "next/link"
import { EyeIcon, HomeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

export default function BuilderPage() {
  const { portfolio, updatePortfolio, isLoaded } = usePortfolioData()
  const [previewOpen, setPreviewOpen] = useState(false)

  const handleReset = () => {
    localStorage.removeItem("dino-portfolio")
  }

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-muted-foreground">Loading your portfolio...</p>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-border bg-secondary/20">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Dino Portfolio Builder</h1>
            <p className="text-muted-foreground">Create your professional portfolio in minutes</p>
          </div>
          <div className="flex gap-3 w-full sm:w-auto flex-wrap">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 rounded-lg text-foreground transition-colors"
            >
              <HomeIcon />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <Button
              onClick={() => setPreviewOpen(true)}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-accent text-accent-foreground hover:shadow-lg rounded-lg transition-all duration-300 hover:scale-105"
            >
              <EyeIcon />
              <span className="hidden sm:inline">Preview</span>
            </Button>
            <PortfolioSettings portfolio={portfolio} onReset={handleReset} />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {/* Form */}
          <div className="md:col-span-2">
            <PortfolioForm data={portfolio} onUpdate={updatePortfolio} />
          </div>

          {/* Preview Panel */}
          <div className="md:col-span-1">
            <div className="sticky top-24 bg-card border border-border rounded-lg p-6 space-y-4">
              <h3 className="text-lg font-bold text-foreground">Preview</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-accent font-semibold mb-1">Name</p>
                  <p className="text-foreground">{portfolio.fullName}</p>
                </div>
                <div>
                  <p className="text-accent font-semibold mb-1">Title</p>
                  <p className="text-foreground">{portfolio.title}</p>
                </div>
                <div>
                  <p className="text-accent font-semibold mb-1">Location</p>
                  <p className="text-foreground">{portfolio.location}</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-accent font-semibold mb-2">Social Links</p>
                  <div className="space-y-2">
                    {portfolio.github && <p className="text-muted-foreground text-xs truncate">GitHub configured</p>}
                    {portfolio.linkedin && (
                      <p className="text-muted-foreground text-xs truncate">LinkedIn configured</p>
                    )}
                    {portfolio.twitter && <p className="text-muted-foreground text-xs truncate">Twitter configured</p>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preview Modal */}
      <PortfolioPreviewModal open={previewOpen} onOpenChange={setPreviewOpen} portfolio={portfolio} />

      <Footer />
    </main>
  )
}
