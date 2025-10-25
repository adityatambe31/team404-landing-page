import React from 'react';
import Footer from '../../components/Footer';

interface FooterLink {
  name: string;
  url: string;
  icon: React.ReactNode;
}

function retentionPolicy(dataType: string) {
  switch (dataType) {
    case 'account':
      return 'Until account deletion';
    case 'usage':
      return 'Up to 24 months';
    case 'logs':
      return '90 days';
    default:
      return 'Unknown';
  }
}

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-mono font-bold mb-8 flex items-center">
            <span className="text-green-400 mr-2">&gt;</span>
            <span className="text-gray-200">Privacy</span>
            <span className="text-red-400">Policy</span>
            <span className="text-green-400 animate-blink">_</span>
          </h1>
          
          <div className="space-y-6 font-mono">
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <h2 className="text-xl text-green-400 mb-3">1.0 Data Collection</h2>
              <p className="text-gray-300 mb-2">
                <span className="text-yellow-500">/**</span> Information we collect <span className="text-yellow-500">*/</span>
              </p>
              <p className="text-gray-400 text-sm mb-4">
                Team404 collects minimal personal data necessary to provide our services. We respect your privacy and are committed to protecting it.
              </p>
              <div className="bg-gray-900 p-3 rounded-md mb-2 text-sm">
                <code className="text-green-400">// Data we may collect</code><br />
                <code className="text-blue-400">const</code> <code className="text-yellow-400">collectedData</code> <code className="text-white">=</code> <code className="text-blue-400">{`{`}</code><br />
                <code className="text-white pl-4">identifiers:</code> <code className="text-orange-400">['email', 'name', 'IP address'],</code><br />
                <code className="text-white pl-4">usage:</code> <code className="text-orange-400">['pages visited', 'time spent', 'actions taken'],</code><br />
                <code className="text-white pl-4">technical:</code> <code className="text-orange-400">['browser type', 'device info', 'cookies']</code><br />
              </div>
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <h2 className="text-xl text-green-400 mb-3">2.0 Data Usage</h2>
              <p className="text-gray-300 mb-2">
                <span className="text-yellow-500">/**</span> How we use your information <span className="text-yellow-500">*/</span>
              </p>
              <p className="text-gray-400 text-sm">
                We use collected information to provide and improve our services, communicate with you, and ensure the security of our platform. We analyze usage patterns to enhance user experience and troubleshoot technical issues.
              </p>
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <h2 className="text-xl text-green-400 mb-3">3.0 Data Storage</h2>
              <p className="text-gray-300 mb-2">
                <span className="text-yellow-500">/**</span> Security practices <span className="text-yellow-500">*/</span>
              </p>
              <p className="text-gray-400 text-sm">
                All collected data is stored securely with encryption, access controls, and regular security audits. We implement industry-standard protection measures and continuously monitor for vulnerabilities.
              </p>
              <div className="bg-gray-900 p-3 rounded-md mt-3 text-sm">
                <code className="text-green-400">// Data retention policy</code><br />
                <code className="text-blue-400">function</code> <code className="text-yellow-400">getRetentionPeriod</code><code className="text-white">(type) {`{`}</code><br />
                <code className="text-white pl-4">return retentionPolicy(type);</code><br />
               
                <code className="text-blue-400">const</code> <code className="text-yellow-400">exampleOutput</code> <code className="text-white">=</code> <code className="text-orange-400">{`getRetentionPeriod('account')`}</code>;<br />
                <p className="text-gray-400 mt-2">Current retention period: {retentionPolicy('account')}</p>
              </div>
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <h2 className="text-xl text-green-400 mb-3">4.0 Your Rights</h2>
              <p className="text-gray-400 text-sm">
                You have the right to access, correct, delete, or export your personal data. You can also object to processing and withdraw consent at any time. To exercise these rights, contact us through our support channels.
              </p>
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <h2 className="text-xl text-green-400 mb-3">5.0 Policy Updates</h2>
              <p className="text-gray-400 text-sm">
                This privacy policy may be updated periodically to reflect changes in our practices. We will notify users of significant changes and provide the effective date of updates.
              </p>
              <div className="bg-gray-900 p-3 rounded-md mt-3 text-sm">
                <code className="text-green-400">// Policy version</code><br />
                <code className="text-blue-400">const</code> <code className="text-yellow-400">policyVersion</code> <code className="text-white">=</code> <code className="text-orange-400">'v2.1'</code>;<br />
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