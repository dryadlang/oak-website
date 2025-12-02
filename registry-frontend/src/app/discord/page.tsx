'use client';

import Header from '@/components/Header';

export default function DiscordPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-indigo-600 rounded-lg flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0189 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Discord Community</h1>
          <p className="text-lg text-gray-600 mb-8">
            Join our Discord server to connect with the Dryad and Oak community
          </p>
          <a
            href="#"
            className="btn btn-primary text-lg px-8 py-3"
          >
            Join Discord Server
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Community Support</h2>
            <p className="text-gray-600 mb-6">
              Get help from the community, ask questions, and share your experiences with Oak and Dryad.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li>• Ask technical questions</li>
              <li>• Share your projects</li>
              <li>• Get help with Oak CLI</li>
              <li>• Discuss Dryad language features</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Development Chat</h2>
            <p className="text-gray-600 mb-6">
              Connect with other developers working on Dryad projects.
              Share ideas and collaborate on open source initiatives.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li>• Real-time discussions</li>
              <li>• Development updates</li>
              <li>• Code reviews and feedback</li>
              <li>• Hackathon announcements</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Community Guidelines</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Do's</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Be respectful and inclusive</li>
                <li>• Help others when you can</li>
                <li>• Share knowledge and resources</li>
                <li>• Report bugs constructively</li>
                <li>• Celebrate successes together</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Don'ts</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Spam or post irrelevant content</li>
                <li>• Be rude or disrespectful</li>
                <li>• Share inappropriate content</li>
                <li>• Ask for ETA on features</li>
                <li>• Create duplicate discussions</li>
              </ul>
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