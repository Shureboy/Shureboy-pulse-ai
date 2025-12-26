export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-6">
            PULSE — AI Personal Memory Archivist
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            An MVP for AI-powered personal memory management and retrieval system
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <h2 className="text-2xl font-bold text-white mb-4">Features</h2>
              <ul className="text-slate-300 space-y-2">
                <li>✓ Next.js with TypeScript & Tailwind CSS</li>
                <li>✓ NextAuth + Prisma authentication</li>
                <li>✓ AI-powered memory search</li>
                <li>✓ Memory management dashboard</li>
                <li>✓ OpenAI integration</li>
              </ul>
            </div>

            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <h2 className="text-2xl font-bold text-white mb-4">Quick Start</h2>
              <ol className="text-slate-300 space-y-2">
                <li>1. Configure environment variables</li>
                <li>2. Install dependencies: npm install</li>
                <li>3. Setup database: npx prisma migrate dev</li>
                <li>4. Run dev server: npm run dev</li>
              </ol>
            </div>
          </div>

          <div className="bg-blue-900/30 border border-blue-500 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-300 mb-2">📊 Analytics Enabled</h3>
            <p className="text-slate-300">
              Vercel Web Analytics is integrated and ready to track your application&apos;s performance.
              Deploy to Vercel to start collecting insights.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
