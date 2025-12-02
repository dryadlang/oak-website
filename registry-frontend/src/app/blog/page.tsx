'use client';

import Header from '@/components/Header';

export default function BlogPage() {
  const posts = [
    {
      title: "Welcome to Oak Package Manager",
      date: "2024-01-15",
      excerpt: "Introducing Oak, the official package manager for Dryad programming language.",
      slug: "welcome-to-oak"
    },
    {
      title: "Getting Started with Dryad Development",
      date: "2024-01-10",
      excerpt: "Learn how to set up your development environment and start building with Dryad.",
      slug: "getting-started-dryad"
    },
    {
      title: "Understanding Oak's Architecture",
      date: "2024-01-05",
      excerpt: "Deep dive into Oak's design principles and technical architecture.",
      slug: "oak-architecture"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Blog</h1>
          <p className="text-lg text-gray-600">
            News, updates, and insights from the Oak Package Manager team
          </p>
        </div>

        <div className="space-y-8">
          {posts.map((post, index) => (
            <article key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</time>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{post.title}</h2>
              <p className="text-gray-600 mb-6">{post.excerpt}</p>
              <a
                href={`/blog/${post.slug}`}
                className="text-primary-600 hover:text-primary-500 font-medium"
              >
                Read more →
              </a>
            </article>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No blog posts yet</h3>
            <p className="text-gray-600">Check back soon for updates and announcements!</p>
          </div>
        )}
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