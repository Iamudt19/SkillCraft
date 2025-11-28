"use client"

import { useState, useEffect } from "react"
import type { PortfolioData } from "@/types/portfolio"

const DEFAULT_PORTFOLIO: PortfolioData = {
  fullName: "Your Name",
  title: "Your Professional Title",
  bio: "Add your professional bio here",
  email: "your.email@example.com",
  phone: "+1 (555) 000-0000",
  location: "City, Country",
  website: "https://yourwebsite.com",
  github: "https://github.com/yourname",
  linkedin: "https://linkedin.com/in/yourname",
  twitter: "https://twitter.com/yourname",
  projects: [],
  skills: [],
  experience: [],
  education: [],
  theme: "dark",
}

export function usePortfolioData() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(DEFAULT_PORTFOLIO)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("dino-portfolio")
    if (stored) {
      try {
        setPortfolio(JSON.parse(stored))
      } catch {
        setPortfolio(DEFAULT_PORTFOLIO)
      }
    }
    setIsLoaded(true)
  }, [])

  const updatePortfolio = (updates: Partial<PortfolioData>) => {
    const updated = { ...portfolio, ...updates }
    setPortfolio(updated)
    localStorage.setItem("dino-portfolio", JSON.stringify(updated))
  }

  return { portfolio, updatePortfolio, isLoaded }
}
