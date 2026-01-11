"use server"

// Define the response type
type ContactFormResponse = {
  success: boolean
  message: string
}

// Define the submission type
export type ContactSubmission = {
  id: number
  name: string
  email: string
  subject: string
  message: string
  created_at: string
}

// In-memory storage for demo purposes
let submissions: ContactSubmission[] = []

export async function submitContactForm(formData: FormData): Promise<ContactFormResponse> {
  try {
    // Extract form data
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const subject = formData.get("subject") as string
    const message = formData.get("message") as string

    // Validate form data
    if (!name || !email || !subject || !message) {
      return {
        success: false,
        message: "All fields are required",
      }
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return {
        success: false,
        message: "Please enter a valid email address",
      }
    }

    // Store submission in memory
    const newSubmission: ContactSubmission = {
      id: submissions.length + 1,
      name,
      email,
      subject,
      message,
      created_at: new Date().toISOString(),
    }
    submissions.push(newSubmission)

    console.log("Contact form submission received:", newSubmission)

    return {
      success: true,
      message: "Thank you for your message. I'll get back to you soon.",
    }
  } catch (error) {
    console.error("Error submitting contact form:", error)
    return {
      success: false,
      message: "There was an error submitting your message. Please try again later.",
    }
  }
}

export async function getContactSubmissions(): Promise<ContactSubmission[]> {
  return [...submissions].sort((a, b) =>
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )
}
