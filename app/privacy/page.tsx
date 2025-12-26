export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-8">Privacy Policy</h1>
          
          <div className="prose prose-invert text-slate-300 space-y-6">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Introduction</h2>
              <p>
                Your privacy is important to us. This Privacy Policy explains how we collect,
                use, disclose, and safeguard your information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>
              <p>
                We may collect information about you in a variety of ways. The information we
                may collect on the Site includes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Personal Data: name, email address, and other account information</li>
                <li>User Content: memories and data you upload to the platform</li>
                <li>Usage Data: information about how you interact with our service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Use of Your Information</h2>
              <p>
                Having accurate information about you permits us to provide you with a smooth,
                efficient, and customized experience. Specifically, we may use information
                collected about you via the Site to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Create and manage your account</li>
                <li>Process your requests and transactions</li>
                <li>Improve our services</li>
                <li>Send periodic emails regarding your account or order</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Analytics</h2>
              <p>
                We use Vercel Web Analytics to understand how our service is being used. This
                helps us improve performance and user experience. Analytics data is processed
                in accordance with privacy regulations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
              <p>
                If you have questions or comments about this Privacy Policy, please contact us.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}
