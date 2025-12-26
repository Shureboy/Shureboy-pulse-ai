export default function Features() {
  const features = [
    {
      title: 'Smart Memory Capture',
      description: 'Easily capture and organize your memories with intuitive tools',
    },
    {
      title: 'AI-Powered Search',
      description: 'Find your memories using semantic search powered by embeddings',
    },
    {
      title: 'Personal AI Assistant',
      description: 'Get insights and answers from your personal knowledge base',
    },
    {
      title: 'Secure Authentication',
      description: 'Your data is protected with industry-standard authentication',
    },
    {
      title: 'Privacy First',
      description: 'Your memories stay private and encrypted',
    },
    {
      title: 'Analytics Dashboard',
      description: 'Track your memory patterns and insights with Vercel Analytics',
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-12 text-center">Features</h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors"
              >
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
