export interface PortfolioData {
  id?: string
  fullName: string
  title: string
  bio: string
  email: string
  phone: string
  location: string
  website?: string
  github?: string
  linkedin?: string
  twitter?: string
  projects: Project[]
  skills: string[]
  experience: Experience[]
  education: Education[]
  theme: "dark" | "light"
}

export interface Project {
  id: string
  title: string
  description: string
  image?: string
  url?: string
  tags: string[]
  year: number
}

export interface Experience {
  id: string
  company: string
  position: string
  description: string
  startDate: string
  endDate: string
  current: boolean
}

export interface Education {
  id: string
  school: string
  degree: string
  field: string
  year: string
}
