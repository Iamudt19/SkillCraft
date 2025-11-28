"use client"

import { useState } from "react"
import type { PortfolioData } from "@/types/portfolio"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GithubIcon, LinkedinIcon, TwitterIcon, GlobeIcon, MailIcon, PhoneIcon, MapPinIcon } from "./icons"

interface PortfolioFormProps {
  data: PortfolioData
  onUpdate: (updates: Partial<PortfolioData>) => void
}

export function PortfolioForm({ data, onUpdate }: PortfolioFormProps) {
  const [activeTab, setActiveTab] = useState("basic")

  const handleBasicChange = (field: keyof PortfolioData, value: string) => {
    onUpdate({ [field]: value })
  }

  const handleSocialChange = (field: string, value: string) => {
    onUpdate({
      [field]: value,
    })
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-8">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="social">Social</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
        </TabsList>

        {/* Basic Information Tab */}
        <TabsContent value="basic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                <Input
                  value={data.fullName}
                  onChange={(e) => handleBasicChange("fullName", e.target.value)}
                  placeholder="Your full name"
                  className="bg-card border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Professional Title</label>
                <Input
                  value={data.title}
                  onChange={(e) => handleBasicChange("title", e.target.value)}
                  placeholder="e.g., Product Designer, Full-stack Developer"
                  className="bg-card border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Bio</label>
                <Textarea
                  value={data.bio}
                  onChange={(e) => handleBasicChange("bio", e.target.value)}
                  placeholder="Write a brief bio about yourself..."
                  rows={4}
                  className="bg-card border-border resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Location</label>
                <div className="flex gap-2 items-center">
                  <MapPinIcon />
                  <Input
                    value={data.location}
                    onChange={(e) => handleBasicChange("location", e.target.value)}
                    placeholder="City, Country"
                    className="bg-card border-border"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <div className="flex gap-2 items-center">
                  <MailIcon />
                  <Input
                    type="email"
                    value={data.email}
                    onChange={(e) => handleBasicChange("email", e.target.value)}
                    placeholder="your.email@example.com"
                    className="bg-card border-border"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                <div className="flex gap-2 items-center">
                  <PhoneIcon />
                  <Input
                    value={data.phone}
                    onChange={(e) => handleBasicChange("phone", e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="bg-card border-border"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Social Links Tab */}
        <TabsContent value="social" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Social & Web Links</CardTitle>
              <CardDescription>Add your online presence</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Website</label>
                <div className="flex gap-2 items-center">
                  <GlobeIcon />
                  <Input
                    value={data.website || ""}
                    onChange={(e) => handleSocialChange("website", e.target.value)}
                    placeholder="https://yourwebsite.com"
                    className="bg-card border-border"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">GitHub</label>
                <div className="flex gap-2 items-center">
                  <GithubIcon />
                  <Input
                    value={data.github || ""}
                    onChange={(e) => handleSocialChange("github", e.target.value)}
                    placeholder="https://github.com/yourname"
                    className="bg-card border-border"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">LinkedIn</label>
                <div className="flex gap-2 items-center">
                  <LinkedinIcon />
                  <Input
                    value={data.linkedin || ""}
                    onChange={(e) => handleSocialChange("linkedin", e.target.value)}
                    placeholder="https://linkedin.com/in/yourname"
                    className="bg-card border-border"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Twitter</label>
                <div className="flex gap-2 items-center">
                  <TwitterIcon />
                  <Input
                    value={data.twitter || ""}
                    onChange={(e) => handleSocialChange("twitter", e.target.value)}
                    placeholder="https://twitter.com/yourname"
                    className="bg-card border-border"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Projects Tab */}
        <TabsContent value="projects" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Featured Projects</CardTitle>
              <CardDescription>Showcase your best work</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Projects feature coming soon. You'll be able to add project descriptions, images, and links here.
              </p>
              <Button disabled className="w-full">
                Add Project
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Skills Tab */}
        <TabsContent value="skills" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
              <CardDescription>List your professional skills</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Skills management coming soon. Add your technical and soft skills to highlight your expertise.
              </p>
              <Button disabled className="w-full">
                Add Skill
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
