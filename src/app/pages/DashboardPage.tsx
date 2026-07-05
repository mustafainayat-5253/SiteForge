import { Link, useNavigate } from 'react-router';
import { Zap, Plus, Settings, ExternalLink, Edit, MoreVertical, Globe, Clock, CheckCircle, AlertCircle, LogOut } from 'lucide-react';
import { mockWebsites } from '../data/mockData';
import { authService } from '../api/services/auth.service';
import { useAuthStore } from '../store/authStore';

export function DashboardPage() {
  const trialDaysLeft = 24;
  const navigate = useNavigate();
  const { user, logout: clearAuth } = useAuthStore();
  const userInitials = user?.email ? user.email.substring(0, 2).toUpperCase() : 'ME';

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout failed on server, clearing local session anyway.");
    } finally {
      clearAuth();
      navigate('/login');
    }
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
              <Link to="/dashboard" className="text-gray-900 font-medium">My Sites</Link>
              <Link to="/marketplace" className="text-gray-600 hover:text-gray-900">Marketplace</Link>
              <Link to="/billing" className="text-gray-600 hover:text-gray-900">Billing</Link>
            </nav>

            <div className="flex items-center gap-4">
              <button 
                onClick={handleLogout}
                className="text-gray-600 hover:text-red-600 flex items-center gap-2 text-sm font-medium transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold uppercase">
                {userInitials}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Trial Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 mb-8 text-white">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5" />
                <span className="font-semibold">Free Trial Active</span>
              </div>
              <p className="text-blue-100 mb-4">
                You have {trialDaysLeft} days left in your trial. Upgrade to keep your sites online after the trial ends.
              </p>
              <Link 
                to="/billing"
                className="inline-block px-6 py-2 bg-white text-blue-600 rounded-lg hover:bg-gray-100 font-medium"
              >
                View Plans
              </Link>
            </div>
            <button className="text-white hover:text-gray-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Websites</h1>
            <p className="text-gray-600 mt-1">Manage and edit your websites</p>
          </div>
          <Link 
            to="/marketplace"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create New Site
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border">
            <div className="text-3xl font-bold text-gray-900 mb-1">{mockWebsites.length}</div>
            <div className="text-sm text-gray-600">Total Sites</div>
          </div>
          <div className="bg-white rounded-xl p-6 border">
            <div className="text-3xl font-bold text-green-600 mb-1">
              {mockWebsites.filter(s => s.status === 'published').length}
            </div>
            <div className="text-sm text-gray-600">Published</div>
          </div>
          <div className="bg-white rounded-xl p-6 border">
            <div className="text-3xl font-bold text-orange-600 mb-1">
              {mockWebsites.filter(s => s.status === 'draft').length}
            </div>
            <div className="text-sm text-gray-600">Drafts</div>
          </div>
          <div className="bg-white rounded-xl p-6 border">
            <div className="text-3xl font-bold text-blue-600 mb-1">2.4K</div>
            <div className="text-sm text-gray-600">Monthly Visitors</div>
          </div>
        </div>

        {/* Websites Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockWebsites.map((website) => (
            <div key={website.id} className="bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="aspect-video bg-gray-100 relative overflow-hidden">
                <img 
                  src={website.thumbnail} 
                  alt={website.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <Link 
                    to={`/editor/${website.id}`}
                    className="px-4 py-2 bg-white text-gray-900 rounded-lg hover:bg-gray-100 flex items-center gap-2"
                  >
                    <Edit className="w-4 h-4" />
                    Edit
                  </Link>
                  {website.status === 'published' && (
                    <a 
                      href={`https://${website.subdomain}.siteforge.com`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-white text-gray-900 rounded-lg hover:bg-gray-100 flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View
                    </a>
                  )}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{website.name}</h3>
                    <p className="text-sm text-gray-600">{website.themeName}</p>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  {website.status === 'published' ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                      <CheckCircle className="w-3 h-3" />
                      Published
                    </span>
                  ) : website.status === 'draft' ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">
                      <Edit className="w-3 h-3" />
                      Draft
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                      <AlertCircle className="w-3 h-3" />
                      Offline
                    </span>
                  )}
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    <span className="truncate">
                      {website.customDomain || `${website.subdomain}.siteforge.com`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Edited {website.lastEdited}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link 
                    to={`/editor/${website.id}`}
                    className="flex-1 px-4 py-2 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 text-center text-sm font-medium"
                  >
                    Edit Site
                  </Link>
                  <Link 
                    to={`/deployment/${website.id}`}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    <Settings className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* Create New Card */}
          <Link 
            to="/marketplace"
            className="bg-white rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-colors flex items-center justify-center min-h-[400px] group"
          >
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gray-100 group-hover:bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Create New Website</h3>
              <p className="text-sm text-gray-600">Choose from 50+ professional themes</p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
