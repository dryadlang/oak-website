'use client';

import Header from '@/components/Header';

export default function ContributePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Contribute</h1>
          <p className="text-lg text-gray-600 mb-8">
            Help us build the future of package management for Dryad
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Code Contributions</h2>
            <p className="text-gray-600 mb-6">
              Contribute to the Oak codebase. We welcome pull requests for bug fixes,
              new features, and improvements.
            </p>
            <a href="/github" className="btn btn-primary">View on GitHub</a>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Documentation</h2>
            <p className="text-gray-600 mb-6">
              Help improve our documentation by writing guides, tutorials,
              and API references.
            </p>
            <a href="/docs" className="btn btn-secondary">View Documentation</a>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Community Support</h2>
            <p className="text-gray-600 mb-6">
              Help other developers by answering questions, moderating discussions,
              and maintaining community resources.
            </p>
            <a href="/discord" className="btn btn-secondary">Join Discord</a>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Testing & QA</h2>
            <p className="text-gray-600 mb-6">
              Help us test new features, report bugs, and ensure Oak works
              reliably across different environments.
            </p>
            <a href="/github" className="btn btn-secondary">Report Issues</a>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Getting Started</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">1. Fork the Repository</h3>
              <p className="text-gray-600">Create your own fork of the Oak repository on GitHub.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">2. Clone and Setup</h3>
              <p className="text-gray-600">Clone your fork and set up the development environment.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">3. Choose an Issue</h3>
              <p className="text-gray-600">Look for issues labeled "good first issue" or "help wanted".</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">4. Submit a Pull Request</h3>
              <p className="text-gray-600">When your changes are ready, submit a pull request for review.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-gray-900">Oak</span>
              </div>
              <p className="text-gray-600">The official package manager for Dryad programming language.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Product</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a className="hover:text-primary-600" href="/packages">Packages</a></li>
                <li><a className="hover:text-primary-600" href="/docs">Documentation</a></li>
                <li><a className="hover:text-primary-600" href="/api">API</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Community</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a className="hover:text-primary-600" href="/github">GitHub</a></li>
                <li><a className="hover:text-primary-600" href="/discord">Discord</a></li>
                <li><a className="hover:text-primary-600" href="/contribute">Contribute</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a className="hover:text-primary-600" href="/about">About</a></li>
                <li><a className="hover:text-primary-600" href="/blog">Blog</a></li>
                <li><a className="hover:text-primary-600" href="/contact">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-600">
            <p>© 2024 Oak Package Manager. Built with ❤️ for the Dryad community.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}