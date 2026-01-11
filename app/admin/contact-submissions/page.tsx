import { getContactSubmissions, type ContactSubmission } from "@/app/actions/contact-form"

export default async function ContactSubmissionsPage() {
  // Fetch submissions from in-memory storage
  const submissions = await getContactSubmissions()

  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-8">Contact Form Submissions</h1>

      {submissions.length === 0 ? (
        <div className="bg-white p-6 rounded-xl border border-beige-200 shadow-lg text-center">
          <p className="text-gray-600">No submissions yet.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {submissions.map((submission) => (
            <div key={submission.id} className="bg-white p-6 rounded-xl border border-beige-200 shadow-lg">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-semibold">{submission.name}</h2>
                  <p className="text-gray-600">{submission.email}</p>
                </div>
                <span className="text-sm text-gray-500">{new Date(submission.created_at).toLocaleString()}</span>
              </div>
              <h3 className="font-medium mb-2">{submission.subject}</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{submission.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
