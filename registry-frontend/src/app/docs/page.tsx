'use client';

import Header from '@/components/Header';

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Documentation</h1>
          <p className="text-lg text-gray-600">
            Everything you need to know about using Oak Package Manager
          </p>
        </div>

        <div className="space-y-8">
          {/* Getting Started */}
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Getting Started</h2>
            <div className="prose prose-gray max-w-none">
              <h3>Installation</h3>
              <p>Install Oak using one of the following methods:</p>
              <div className="bg-gray-50 rounded-md p-4 mb-4">
                <code className="text-sm">
                  # Using Cargo (recommended)<br/>
                  cargo install oak<br/><br/>
                  # Or download from releases<br/>
                  curl -L https://github.com/Dryad-lang/oak/releases/latest/download/oak -o /usr/local/bin/oak<br/>
                  chmod +x /usr/local/bin/oak
                </code>
              </div>

              <h3>Basic Usage</h3>
              <p>Initialize a new Dryad project:</p>
              <div className="bg-gray-50 rounded-md p-4 mb-4">
                <code className="text-sm">
                  oak init my-project<br/>
                  cd my-project
                </code>
              </div>
            </div>
          </section>

          {/* Package Management */}
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Package Management</h2>
            <div className="prose prose-gray max-w-none">
              <h3>Installing Packages</h3>
              <div className="bg-gray-50 rounded-md p-4 mb-4">
                <code className="text-sm">
                  # Install latest version<br/>
                  oak install package-name<br/><br/>
                  # Install specific version<br/>
                  oak install package-name@1.0.0<br/><br/>
                  # Install from local path<br/>
                  oak install ./local-package
                </code>
              </div>

              <h3>Publishing Packages</h3>
              <div className="bg-gray-50 rounded-md p-4 mb-4">
                <code className="text-sm">
                  # Publish to registry<br/>
                  oak publish<br/><br/>
                  # Publish specific version<br/>
                  oak publish --version 1.0.0
                </code>
              </div>
            </div>
          </section>

          {/* Configuration */}
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Configuration</h2>
            <div className="prose prose-gray max-w-none">
              <h3>oaklibs.json</h3>
              <p>The <code>oaklibs.json</code> file contains your project configuration:</p>
              <div className="bg-gray-50 rounded-md p-4 mb-4">
                <pre className="text-sm">
{`{
  "name": "my-package",
  "version": "1.0.0",
  "description": "My awesome package",
  "main": "src/main.dryad",
  "dependencies": {
    "useful-lib": "^1.0.0"
  },
  "devDependencies": {
    "test-framework": "^2.0.0"
  }
}`}
                </pre>
              </div>

              <h3>oaklock.json</h3>
              <p>The lock file ensures reproducible builds:</p>
              <div className="bg-gray-50 rounded-md p-4 mb-4">
                <pre className="text-sm">
{`{
  "version": "1.0",
  "packages": {
    "useful-lib": {
      "version": "1.2.3",
      "integrity": "sha256-..."
    }
  }
}`}
                </pre>
              </div>
            </div>
          </section>

          {/* CLI Reference */}
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">CLI Reference</h2>
            <div className="prose prose-gray max-w-none">
              <h3>Commands</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Command</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">oak init</td>
                      <td className="px-6 py-4 text-sm text-gray-500">Initialize a new Dryad project</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">oak install</td>
                      <td className="px-6 py-4 text-sm text-gray-500">Install packages</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">oak publish</td>
                      <td className="px-6 py-4 text-sm text-gray-500">Publish a package to the registry</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">oak update</td>
                      <td className="px-6 py-4 text-sm text-gray-500">Update dependencies</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">oak list</td>
                      <td className="px-6 py-4 text-sm text-gray-500">List installed packages</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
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