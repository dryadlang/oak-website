'use client';

import Header from '@/components/Header';

export default function ApiPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">API Reference</h1>
          <p className="text-lg text-gray-600">
            Complete API documentation for the Oak Package Manager registry
          </p>
        </div>

        <div className="space-y-8">
          {/* Overview */}
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
            <div className="prose prose-gray max-w-none">
              <p>The Oak Package Manager API provides programmatic access to package management operations. All API endpoints return JSON responses.</p>

              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mt-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-blue-700">
                      <strong>Base URL:</strong> <code>http://localhost:4000/api</code>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Authentication */}
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Authentication</h2>
            <div className="prose prose-gray max-w-none">
              <p>Most API endpoints require authentication. Include your API token in the request headers:</p>
              <div className="bg-gray-50 rounded-md p-4 mb-4">
                <code className="text-sm">
                  Authorization: Bearer YOUR_API_TOKEN
                </code>
              </div>
              <p>Get your API token from your account settings in the web interface.</p>
            </div>
          </section>

          {/* Packages API */}
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Packages</h2>

            {/* List Packages */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">GET</span>
                <code className="text-lg font-mono">/packages</code>
              </div>
              <p className="text-gray-600 mb-4">List all available packages in the registry.</p>

              <h4 className="font-semibold mb-2">Response</h4>
              <div className="bg-gray-50 rounded-md p-4">
                <pre className="text-sm">
{`{
  "packages": [
    {
      "name": "string",
      "description": "string",
      "version": "string",
      "author": "string",
      "url": "string",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
}`}
                </pre>
              </div>
            </div>

            {/* Get Package */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">GET</span>
                <code className="text-lg font-mono">/packages/{'{name}'}</code>
              </div>
              <p className="text-gray-600 mb-4">Get detailed information about a specific package.</p>

              <h4 className="font-semibold mb-2">Parameters</h4>
              <ul className="list-disc list-inside mb-4 text-gray-600">
                <li><code>name</code> (path): Package name</li>
              </ul>

              <h4 className="font-semibold mb-2">Response</h4>
              <div className="bg-gray-50 rounded-md p-4">
                <pre className="text-sm">
{`{
  "package": {
    "name": "string",
    "description": "string",
    "version": "string",
    "author": "string",
    "license": "string",
    "homepage": "string",
    "repository": "string",
    "dependencies": {},
    "devDependencies": {},
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}`}
                </pre>
              </div>
            </div>

            {/* Create Package */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">POST</span>
                <code className="text-lg font-mono">/packages</code>
              </div>
              <p className="text-gray-600 mb-4">Create a new package in the registry.</p>

              <h4 className="font-semibold mb-2">Request Body</h4>
              <div className="bg-gray-50 rounded-md p-4 mb-4">
                <pre className="text-sm">
{`{
  "name": "string (required)",
  "description": "string",
  "version": "string",
  "license": "string"
}`}
                </pre>
              </div>

              <h4 className="font-semibold mb-2">Response</h4>
              <div className="bg-gray-50 rounded-md p-4">
                <pre className="text-sm">
{`{
  "package": {
    "name": "string",
    "description": "string",
    "version": "string",
    "created_at": "2024-01-01T00:00:00Z"
  }
}`}
                </pre>
              </div>
            </div>
          </section>

          {/* Installation API */}
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Installation</h2>

            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">POST</span>
                <code className="text-lg font-mono">/install/{'{name}'}</code>
              </div>
              <p className="text-gray-600 mb-4">Install a package using the Oak CLI.</p>

              <h4 className="font-semibold mb-2">Parameters</h4>
              <ul className="list-disc list-inside mb-4 text-gray-600">
                <li><code>name</code> (path): Package name</li>
              </ul>

              <h4 className="font-semibold mb-2">Request Body</h4>
              <div className="bg-gray-50 rounded-md p-4 mb-4">
                <pre className="text-sm">
{`{
  "version": "string (optional)"
}`}
                </pre>
              </div>

              <h4 className="font-semibold mb-2">Response</h4>
              <div className="bg-gray-50 rounded-md p-4">
                <pre className="text-sm">
{`{
  "message": "Package installed successfully",
  "output": "Installation output..."
}`}
                </pre>
              </div>
            </div>
          </section>

          {/* Error Responses */}
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Error Responses</h2>
            <div className="prose prose-gray max-w-none">
              <p>All API errors follow this format:</p>
              <div className="bg-red-50 rounded-md p-4">
                <pre className="text-sm">
{`{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": "Additional error details"
}`}
                </pre>
              </div>

              <h3>Common HTTP Status Codes</h3>
              <ul className="list-disc list-inside text-gray-600">
                <li><strong>200 OK:</strong> Request successful</li>
                <li><strong>201 Created:</strong> Resource created successfully</li>
                <li><strong>400 Bad Request:</strong> Invalid request parameters</li>
                <li><strong>401 Unauthorized:</strong> Authentication required</li>
                <li><strong>403 Forbidden:</strong> Insufficient permissions</li>
                <li><strong>404 Not Found:</strong> Resource not found</li>
                <li><strong>500 Internal Server Error:</strong> Server error</li>
              </ul>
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