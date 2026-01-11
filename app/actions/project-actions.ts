"use server"

import { revalidatePath } from "next/cache"

export type Project = {
  id: number
  title: string
  description: string
  long_description?: string
  technologies: string[]
  image_url: string
  demo_link?: string
  code_link?: string
  featured: boolean
  created_at: string
  updated_at: string
}

// Mock project data - replace with your actual projects
const mockProjects: Project[] = [
  {
    id: 1,
    title: "AI-Powered Analytics Dashboard",
    description: "A comprehensive analytics dashboard leveraging machine learning for predictive insights.",
    long_description: "Built with Next.js and Python, this dashboard provides real-time analytics with ML-powered predictions for business metrics.",
    technologies: ["Next.js", "Python", "TensorFlow", "PostgreSQL"],
    image_url: "/placeholder.svg?height=400&width=600",
    demo_link: "https://example.com/demo",
    code_link: "https://github.com/example/project",
    featured: true,
    created_at: "2024-01-15T00:00:00Z",
    updated_at: "2024-01-15T00:00:00Z",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration and inventory management.",
    long_description: "A scalable e-commerce platform featuring Stripe integration, real-time inventory tracking, and admin dashboard.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    image_url: "/placeholder.svg?height=400&width=600",
    demo_link: "https://example.com/shop",
    code_link: "https://github.com/example/ecommerce",
    featured: true,
    created_at: "2024-02-20T00:00:00Z",
    updated_at: "2024-02-20T00:00:00Z",
  },
  {
    id: 3,
    title: "Real-Time Chat Application",
    description: "WebSocket-based chat application with end-to-end encryption.",
    long_description: "Secure messaging platform with real-time updates, file sharing, and group chat capabilities.",
    technologies: ["TypeScript", "Socket.io", "Redis", "React"],
    image_url: "/placeholder.svg?height=400&width=600",
    demo_link: "https://example.com/chat",
    code_link: "https://github.com/example/chat",
    featured: false,
    created_at: "2024-03-10T00:00:00Z",
    updated_at: "2024-03-10T00:00:00Z",
  },
]

// In-memory storage for demo purposes
let projects = [...mockProjects]

export async function getProjects() {
  try {
    return { projects: [...projects].sort((a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    ), error: null }
  } catch (error) {
    console.error("Error fetching projects:", error)
    return { projects: [], error: "Failed to fetch projects" }
  }
}

export async function getFeaturedProjects() {
  try {
    const featuredProjects = projects
      .filter(p => p.featured)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    return { projects: featuredProjects, error: null }
  } catch (error) {
    console.error("Error fetching featured projects:", error)
    return { projects: [], error: "Failed to fetch featured projects" }
  }
}

export async function getProjectById(id: number) {
  try {
    const project = projects.find(p => p.id === id)
    return { project: project || null, error: null }
  } catch (error) {
    console.error("Error fetching project:", error)
    return { project: null, error: "Failed to fetch project" }
  }
}

export async function createProject(formData: FormData) {
  try {
    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const long_description = (formData.get("long_description") as string) || undefined
    const technologies = (formData.get("technologies") as string).split(",").map((tech) => tech.trim())
    const image_url = formData.get("image_url") as string
    const demo_link = (formData.get("demo_link") as string) || undefined
    const code_link = (formData.get("code_link") as string) || undefined
    const featured = formData.get("featured") === "on"

    const newProject: Project = {
      id: Math.max(...projects.map(p => p.id), 0) + 1,
      title,
      description,
      long_description,
      technologies,
      image_url,
      demo_link,
      code_link,
      featured,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    projects.push(newProject)

    revalidatePath("/projects")
    revalidatePath("/")
    return { success: true, error: null }
  } catch (error) {
    console.error("Error creating project:", error)
    return { success: false, error: "Failed to create project" }
  }
}

export async function updateProject(id: number, formData: FormData) {
  try {
    const index = projects.findIndex(p => p.id === id)
    if (index === -1) {
      return { success: false, error: "Project not found" }
    }

    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const long_description = (formData.get("long_description") as string) || undefined
    const technologies = (formData.get("technologies") as string).split(",").map((tech) => tech.trim())
    const image_url = formData.get("image_url") as string
    const demo_link = (formData.get("demo_link") as string) || undefined
    const code_link = (formData.get("code_link") as string) || undefined
    const featured = formData.get("featured") === "on"

    projects[index] = {
      ...projects[index],
      title,
      description,
      long_description,
      technologies,
      image_url,
      demo_link,
      code_link,
      featured,
      updated_at: new Date().toISOString(),
    }

    revalidatePath("/projects")
    revalidatePath("/")
    return { success: true, error: null }
  } catch (error) {
    console.error("Error updating project:", error)
    return { success: false, error: "Failed to update project" }
  }
}

export async function deleteProject(id: number) {
  try {
    projects = projects.filter(p => p.id !== id)

    revalidatePath("/projects")
    revalidatePath("/")
    return { success: true, error: null }
  } catch (error) {
    console.error("Error deleting project:", error)
    return { success: false, error: "Failed to delete project" }
  }
}
