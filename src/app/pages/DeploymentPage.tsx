import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { 
  Zap, 
  ArrowLeft, 
  Globe, 
  Server, 
  ShoppingCart,
  Check,
  Copy,
  ExternalLink,
  Settings as SettingsIcon,
  AlertCircle
} from 'lucide-react';

type DeploymentType = 'platform' | 'ftp' | 'domain';

export function DeploymentPage() {
  const { siteId } = useParams();
  const [deploymentType, setDeploymentType] = useState<DeploymentType>('platform');
  const [subdomain, setSubdomain] = useState('mybusiness');
  const [customDomain, setCustomDomain] = useState('');
  const [ftpConfig, setFtpConfig] = useState({
    host: '',
    username: '',
    password: '',
    port: '21',
    path: '/public_html',
  });

  const handleDeploy = () => {
    alert('Deployment initiated! (This is a demo)');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <Zap className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold">SiteForge</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/dashboard" className="text-gray-600 hover:text-gray-900">My Sites</Link>
              <Link to="/marketplace" className="text-gray-600 hover:text-gray-900">Marketplace</Link>
              <Link to="/billing" className="text-gray-600 hover:text-gray-900">Billing</Link>
            </nav>

            <div className="flex items-center gap-4">
              <button className="text-gray-600 hover:text-gray-900">
                <SettingsIcon className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                JD
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Link */}
        <Link 
          to="/dashboard"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Deployment Settings</h1>
          <p className="text-gray-600">Configure how and where your website will be published</p>
        </div>

        {/* Deployment Type Selection */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Choose Deployment Method</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <button
              onClick={() => setDeploymentType('platform')}
              className={`p-6 rounded-xl border-2 text-left transition-all ${
                deploymentType === 'platform'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                deploymentType === 'platform' ? 'bg-blue-600' : 'bg-gray-100'
              }`}>
                <Zap className={`w-6 h-6 ${deploymentType === 'platform' ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Platform Hosting</h3>
              <p className="text-sm text-gray-600">Deploy to our fast, secure platform with free SSL and CDN</p>
              {deploymentType === 'platform' && (
                <div className="mt-3 flex items-center gap-2 text-sm text-blue-600">
                  <Check className="w-4 h-4" />
                  Selected
                </div>
              )}
            </button>

            <button
              onClick={() => setDeploymentType('ftp')}
              className={`p-6 rounded-xl border-2 text-left transition-all ${
                deploymentType === 'ftp'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                deploymentType === 'ftp' ? 'bg-blue-600' : 'bg-gray-100'
              }`}>
                <Server className={`w-6 h-6 ${deploymentType === 'ftp' ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Your Hosting</h3>
              <p className="text-sm text-gray-600">Deploy to your own server via FTP/SFTP</p>
              {deploymentType === 'ftp' && (
                <div className="mt-3 flex items-center gap-2 text-sm text-blue-600">
                  <Check className="w-4 h-4" />
                  Selected
                </div>
              )}
            </button>

            <button
              onClick={() => setDeploymentType('domain')}
              className={`p-6 rounded-xl border-2 text-left transition-all ${
                deploymentType === 'domain'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                deploymentType === 'domain' ? 'bg-blue-600' : 'bg-gray-100'
              }`}>
                <Globe className={`w-6 h-6 ${deploymentType === 'domain' ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Custom Domain</h3>
              <p className="text-sm text-gray-600">Connect or purchase your own domain name</p>
              {deploymentType === 'domain' && (
                <div className="mt-3 flex items-center gap-2 text-sm text-blue-600">
                  <Check className="w-4 h-4" />
                  Selected
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Configuration Forms */}
        <div className="bg-white rounded-xl border p-8">
          {deploymentType === 'platform' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Hosting Configuration</h3>
                <p className="text-gray-600 mb-6">
                  Your site will be hosted on our high-performance platform with automatic SSL and global CDN.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Choose your subdomain
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={subdomain}
                    onChange={(e) => setSubdomain(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="mybusiness"
                  />
                  <div className="flex items-center px-4 bg-gray-50 border border-gray-300 rounded-lg text-gray-600">
                    .siteforge.com
                  </div>
                </div>
                {subdomain && (
                  <p className="text-sm text-gray-500 mt-2">
                    Your site will be available at: <span className="font-medium text-blue-600">
                      {subdomain}.siteforge.com
                    </span>
                  </p>
                )}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <p className="font-medium mb-1">What's included:</p>
                    <ul className="space-y-1 text-blue-800">
                      <li>• Free SSL certificate</li>
                      <li>• Global CDN for fast loading</li>
                      <li>• 99.9% uptime guarantee</li>
                      <li>• Automatic backups</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  Save as Draft
                </button>
                <button 
                  onClick={handleDeploy}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
                >
                  <Zap className="w-5 h-5" />
                  Deploy Now
                </button>
              </div>
            </div>
          )}

          {deploymentType === 'ftp' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">FTP/SFTP Configuration</h3>
                <p className="text-gray-600 mb-6">
                  Enter your hosting credentials to deploy your website to your own server.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    FTP Host
                  </label>
                  <input
                    type="text"
                    value={ftpConfig.host}
                    onChange={(e) => setFtpConfig({ ...ftpConfig, host: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="ftp.yourhost.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    value={ftpConfig.username}
                    onChange={(e) => setFtpConfig({ ...ftpConfig, username: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="username"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={ftpConfig.password}
                    onChange={(e) => setFtpConfig({ ...ftpConfig, password: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="••••••••"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Port
                  </label>
                  <input
                    type="text"
                    value={ftpConfig.port}
                    onChange={(e) => setFtpConfig({ ...ftpConfig, port: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="21"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Remote Path
                  </label>
                  <input
                    type="text"
                    value={ftpConfig.path}
                    onChange={(e) => setFtpConfig({ ...ftpConfig, path: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="/public_html"
                  />
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-orange-900">
                    <p className="font-medium mb-1">Security Note:</p>
                    <p className="text-orange-800">
                      Your credentials are encrypted and stored securely. We recommend using SFTP when available for enhanced security.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  Test Connection
                </button>
                <button 
                  onClick={handleDeploy}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
                >
                  <Server className="w-5 h-5" />
                  Deploy to FTP
                </button>
              </div>
            </div>
          )}

          {deploymentType === 'domain' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Custom Domain Configuration</h3>
                <p className="text-gray-600 mb-6">
                  Connect your existing domain or purchase a new one.
                </p>
              </div>

              {/* Tabs */}
              <div className="border-b">
                <nav className="flex gap-4">
                  <button className="px-4 py-2 border-b-2 border-blue-600 text-blue-600 font-medium">
                    Connect Domain
                  </button>
                  <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
                    Purchase Domain
                  </button>
                </nav>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Domain Name
                </label>
                <input
                  type="text"
                  value={customDomain}
                  onChange={(e) => setCustomDomain(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="www.yourdomain.com"
                />
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4">DNS Configuration</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Add these DNS records to your domain registrar to connect your domain:
                </p>
                
                <div className="space-y-3">
                  <div className="bg-white border rounded-lg p-4">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500 mb-1">Type</div>
                        <div className="font-mono font-semibold">A</div>
                      </div>
                      <div>
                        <div className="text-gray-500 mb-1">Name</div>
                        <div className="font-mono">@</div>
                      </div>
                      <div>
                        <div className="text-gray-500 mb-1 flex items-center justify-between">
                          Value
                          <button className="text-blue-600 hover:text-blue-700">
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="font-mono text-xs">76.76.21.21</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border rounded-lg p-4">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500 mb-1">Type</div>
                        <div className="font-mono font-semibold">CNAME</div>
                      </div>
                      <div>
                        <div className="text-gray-500 mb-1">Name</div>
                        <div className="font-mono">www</div>
                      </div>
                      <div>
                        <div className="text-gray-500 mb-1 flex items-center justify-between">
                          Value
                          <button className="text-blue-600 hover:text-blue-700">
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="font-mono text-xs">cname.siteforge.com</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <p className="font-medium mb-1">SSL Certificate:</p>
                    <p className="text-blue-800">
                      We'll automatically provision a free SSL certificate once your domain is verified.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  Verify Domain
                </button>
                <button 
                  onClick={handleDeploy}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
                >
                  <Globe className="w-5 h-5" />
                  Connect Domain
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Deployment History */}
        <div className="mt-8 bg-white rounded-xl border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Deployment History</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-gray-900">Successful deployment</div>
                  <div className="text-sm text-gray-500">April 5, 2026 at 2:34 PM</div>
                </div>
              </div>
              <a href="#" className="text-blue-600 hover:text-blue-700 flex items-center gap-1 text-sm">
                View
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <div className="flex items-center justify-between py-3 border-b">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-gray-900">Successful deployment</div>
                  <div className="text-sm text-gray-500">April 2, 2026 at 10:15 AM</div>
                </div>
              </div>
              <a href="#" className="text-blue-600 hover:text-blue-700 flex items-center gap-1 text-sm">
                View
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-gray-900">Initial deployment</div>
                  <div className="text-sm text-gray-500">March 15, 2026 at 4:52 PM</div>
                </div>
              </div>
              <a href="#" className="text-blue-600 hover:text-blue-700 flex items-center gap-1 text-sm">
                View
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
