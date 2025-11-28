"use client"

import { useState } from "react"
import type { PortfolioData } from "@/types/portfolio"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  Download2Icon,
  Share2Icon,
} from "./icons"

interface PortfolioPreviewModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  portfolio: PortfolioData
}

export function PortfolioPreviewModal({ open, onOpenChange, portfolio }: PortfolioPreviewModalProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyLink = () => {
    const url = `${window.location.origin}/portfolio`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleExportJSON = () => {
    const element = document.createElement("a")
    const file = new Blob([JSON.stringify(portfolio, null, 2)], { type: "application/json" })
    element.href = URL.createObjectURL(file)
    element.download = `${portfolio.fullName.replace(/\s+/g, "-").toLowerCase()}-portfolio.json`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Portfolio Preview</DialogTitle>
          <DialogDescription>See how your portfolio looks to others</DialogDescription>
        </DialogHeader>

        {/* Preview Content */}
        <div className="space-y-8 py-6">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <p className="text-accent text-xs font-semibold tracking-widest uppercase">Professional Profile</p>
            <h1 className="text-3xl font-bold text-foreground">{portfolio.fullName}</h1>
            <p className="text-xl text-muted-foreground">{portfolio.title}</p>
            <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">{portfolio.bio}</p>
          </div>

          {/* Contact Info */}
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-center gap-2">
              <MapPinIcon />
              <span className="text-muted-foreground">{portfolio.location}</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <MailIcon />
              <a href={`mailto:${portfolio.email}`} className="text-foreground hover:text-accent transition-colors">
                {portfolio.email}
              </a>
            </div>
          </div>

          {/* Social Links */}
          {(portfolio.github || portfolio.linkedin || portfolio.twitter || portfolio.website) && (
            <div className="flex gap-3 justify-center">
              {portfolio.github && (
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-card transition-colors"
                  title="GitHub"
                >
                  <GithubIcon />
                </a>
              )}
              {portfolio.linkedin && (
                <a
                  href={portfolio.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-card transition-colors"
                  title="LinkedIn"
                >
                  <LinkedinIcon />
                </a>
              )}
              {portfolio.twitter && (
                <a
                  href={portfolio.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-card transition-colors"
                  title="Twitter"
                >
                  <TwitterIcon />
                </a>
              )}
              {portfolio.website && (
                <a
                  href={portfolio.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-card transition-colors"
                  title="Website"
                >
                  <GlobeIcon />
                </a>
              )}
            </div>
          )}

          {/* Skills Preview */}
          {portfolio.skills.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground text-center">Skills</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {portfolio.skills.slice(0, 5).map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 bg-accent/20 text-accent text-xs rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 pt-6 border-t border-border">
          <Button onClick={handleCopyLink} variant="outline" className="w-full gap-2 bg-transparent">
            <Share2Icon />
            {copied ? "Link Copied!" : "Copy Portfolio Link"}
          </Button>
          <Button onClick={handleExportJSON} variant="outline" className="w-full gap-2 bg-transparent">
            <Download2Icon />
            Export as JSON
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
