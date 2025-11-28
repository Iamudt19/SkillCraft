"use client"

import type { PortfolioData } from "@/types/portfolio"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { SettingsIcon, Trash2Icon } from "./icons"

interface PortfolioSettingsProps {
  portfolio: PortfolioData
  onReset: () => void
}

export function PortfolioSettings({ portfolio, onReset }: PortfolioSettingsProps) {
  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset your portfolio? This cannot be undone.")) {
      onReset()
      window.location.reload()
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" title="Settings" className="rounded-lg bg-transparent">
          <SettingsIcon />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Portfolio Settings</DialogTitle>
          <DialogDescription>Manage your portfolio preferences and data</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-6">
          {/* Portfolio Stats */}
          <div className="space-y-3 p-4 bg-secondary/30 rounded-lg">
            <h3 className="font-semibold text-foreground">Portfolio Stats</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Full Name</p>
                <p className="text-foreground font-medium truncate">{portfolio.fullName}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Projects</p>
                <p className="text-foreground font-medium">{portfolio.projects.length}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Skills</p>
                <p className="text-foreground font-medium">{portfolio.skills.length}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Experience</p>
                <p className="text-foreground font-medium">{portfolio.experience.length}</p>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="space-y-3 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <h3 className="font-semibold text-red-400">Danger Zone</h3>
            <p className="text-sm text-muted-foreground">
              Reset all portfolio data to defaults. This action cannot be undone.
            </p>
            <Button onClick={handleReset} variant="destructive" className="w-full gap-2">
              <Trash2Icon />
              Reset Portfolio
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
