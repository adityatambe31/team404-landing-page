import React from 'react';
import Footer from '@/components/Footer';


export default function Terms() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-mono font-bold mb-8 flex items-center">
            <span className="text-green-400 mr-2">&gt;</span>
            <span className="text-gray-200">Terms</span>
            <span className="text-green-400 animate-blink">_</span>
          </h1>
          
          <div className="space-y-6 font-mono">
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <h2 className="text-xl text-green-400 mb-3">1.0 Introduction</h2>
              <p className="text-gray-300 mb-2">
                <span className="text-yellow-500">/**</span> Welcome to Team404. These terms govern your use of our website and services. <span className="text-yellow-500">*/</span>
              </p>
              <p className="text-gray-400 text-sm">
                By accessing or using our website, you agree to be bound by these terms. If you disagree with any part of these terms, you may not access our services.
              </p>
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <h2 className="text-xl text-green-400 mb-3">2.0 Service Usage</h2>
              <p className="text-gray-300 mb-2">
                <span className="text-yellow-500">/**</span> Acceptable use policy <span className="text-yellow-500">*/</span>
              </p>
              <p className="text-gray-400 text-sm mb-4">
                You must not use our website in any way that causes, or may cause, damage to the website or impairment of the availability or accessibility of the website.
              </p>
              <div className="bg-gray-900 p-3 rounded-md mb-2 text-sm">
                <code className="text-green-400">// Example of prohibited activities</code><br />
                <code className="text-blue-400">const</code> <code className="text-yellow-400">prohibitedActivities</code> <code className="text-white">=</code> <code className="text-blue-400">[</code><br />
                <code className="text-white pl-4">'Unauthorized access attempts',</code><br />
                <code className="text-white pl-4">'Distributing malware',</code><br />
                <code className="text-white pl-4">'Data scraping without permission',</code><br />
                <code className="text-white pl-4">'Denial of service attacks'</code><br />
                <code className="text-blue-400">];</code>
              </div>
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <h2 className="text-xl text-green-400 mb-3">3.0 Intellectual Property</h2>
              <p className="text-gray-300 mb-2">
                <span className="text-yellow-500">/**</span> Copyright and ownership <span className="text-yellow-500">*/</span>
              </p>
              <p className="text-gray-400 text-sm">
                All content published on this website, including but not limited to text, graphics, logos, icons, images, audio clips, digital downloads, and software, is the property of Team404 or its content suppliers and is protected by international copyright laws.
              </p>
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <h2 className="text-xl text-green-400 mb-3">4.0 Limitation of Liability</h2>
              <p className="text-gray-400 text-sm">
                Team404 will not be liable to you in respect of any losses arising out of any event or events beyond our reasonable control. We are not responsible for any business losses, loss of revenue, income, profits, or data to third parties.
              </p>
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <h2 className="text-xl text-green-400 mb-3">5.0 Changes to These Terms</h2>
              <p className="text-gray-400 text-sm">
                We may revise these terms of use from time to time. The revised terms will apply from the date of their publication on our website.
              </p>
              <div className="bg-gray-900 p-3 rounded-md mt-3 text-sm">
                <code className="text-green-400">// Last updated</code><br />
                <code className="text-blue-400">const</code> <code className="text-yellow-400">lastUpdated</code> <code className="text-white">=</code> <code className="text-orange-400">'2025-03-01'</code>;
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
