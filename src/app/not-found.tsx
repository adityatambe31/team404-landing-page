"use client";
import Link from 'next/link';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">
      <div className="container mx-auto px-4">
        <div className="min-h-[80vh] flex flex-col items-center justify-center">
          <div className="text-center space-y-6">
            <div className="font-mono text-6xl font-bold flex items-center justify-center space-x-4">
              <span className="text-green-400">&gt;</span>
              <span className="text-gray-200">Error</span>
              <span className="text-red-400">404</span>
              <span className="text-green-400 animate-blink">_</span>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 max-w-2xl mx-auto mt-8">
              <p className="text-sm text-gray-400 font-mono mb-4">
                <span className="text-green-400">$</span> echo "Page not found"
              </p>
              
              <div className="bg-gray-900 p-4 rounded-md text-sm font-mono">
                <code className="text-green-400">// Error details</code><br />
                <code className="text-blue-400">const</code> <code className="text-yellow-400">error</code> <code className="text-white">=</code> <code className="text-blue-400">{`{`}</code><br />
                <code className="text-white pl-4">status:</code> <code className="text-orange-400">404</code><code className="text-white">,</code><br />
                <code className="text-white pl-4">message:</code> <code className="text-orange-400">'The requested page could not be found'</code><code className="text-white">,</code><br />
                <code className="text-white pl-4">suggestion:</code> <code className="text-orange-400">'Try checking the URL or navigate back home'</code><br />
              </div>
              
              <div className="mt-8 flex justify-center space-x-4">
                <Link 
                  href="/"
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-md font-mono text-sm transition-colors"
                >
                  Back to Home
                </Link>
                <button 
                  onClick={() => window.history.back()}
                  className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-md font-mono text-sm transition-colors"
                >
                  Go Back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}