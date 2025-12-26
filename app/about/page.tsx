export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-6">About PULSE</h1>
          <div className="prose prose-invert">
            <p className="text-lg text-slate-300 mb-6">
              PULSE is an AI-powered personal memory archivist designed to help you 
              organize, retrieve, and leverage your personal knowledge and experiences.
            </p>
            <h2 className="text-3xl font-bold text-white mt-8 mb-4">Our Mission</h2>
            <p className="text-slate-300 mb-6">
              To empower individuals with intelligent tools that make their personal 
              information easily accessible and actionable.
            </p>
            <h2 className="text-3xl font-bold text-white mt-8 mb-4">Technology Stack</h2>
            <ul className="text-slate-300 space-y-2 mb-6">
              <li>Next.js for modern web application development</li>
              <li>TypeScript for type-safe code</li>
              <li>Tailwind CSS for responsive design</li>
              <li>Prisma for database ORM</li>
              <li>OpenAI API for AI capabilities</li>
              <li>NextAuth for secure authentication</li>
              <li>Vercel for deployment and analytics</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}
