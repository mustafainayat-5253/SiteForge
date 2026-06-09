import { useState } from 'react';
import { Link } from 'react-router';
import { Zap, Settings, Search, Filter, Star, Eye, ArrowRight } from 'lucide-react';
import { mockThemes } from '../data/mockData';

export function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStyle, setSelectedStyle] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [previewTheme, setPreviewTheme] = useState<any>(null);

  const categories = ['All', 'Business', 'Restaurant', 'Fitness', 'Real Estate', 'E-commerce', 'Portfolio', 'Healthcare', 'Technology'];
  const styles = ['All', 'Modern', 'Elegant', 'Bold', 'Luxury', 'Minimal', 'Artistic', 'Professional', 'Cozy'];

  const filteredThemes = mockThemes.filter(theme => {
    const matchesCategory = selectedCategory === 'All' || theme.category === selectedCategory;
    const matchesStyle = selectedStyle === 'All' || theme.style === selectedStyle;
    const matchesSearch = searchQuery === '' || 
      theme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      theme.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesStyle && matchesSearch;
  });

  const handlePreview = (theme: any) => {
    setPreviewTheme(theme);
    setShowPreview(true);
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
              <Link to="/marketplace" className="text-gray-900 font-medium">Marketplace</Link>
              <Link to="/billing" className="text-gray-600 hover:text-gray-900">Billing</Link>
            </nav>

            <div className="flex items-center gap-4">
              <button className="text-gray-600 hover:text-gray-900">
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                JD
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Theme Marketplace</h1>
          <p className="text-gray-600">Choose from {mockThemes.length} professionally designed themes</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border p-6 mb-8">
          <div className="grid md:grid-cols-12 gap-4">
            <div className="md:col-span-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search themes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div className="md:col-span-3">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
              >
                {styles.map(style => (
                  <option key={style} value={style}>{style} Style</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 text-sm text-gray-600">
            <span>Showing {filteredThemes.length} themes</span>
            {(selectedCategory !== 'All' || selectedStyle !== 'All' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedStyle('All');
                  setSearchQuery('');
                }}
                className="text-blue-600 hover:text-blue-700 ml-2"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Featured Themes */}
        {selectedCategory === 'All' && selectedStyle === 'All' && !searchQuery && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Themes</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {mockThemes.filter(t => t.featured).map(theme => (
                <div key={theme.id} className="bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="relative aspect-video bg-gray-100 overflow-hidden">
                    <img 
                      src={theme.thumbnail} 
                      alt={theme.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-semibold rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current" />
                        Featured
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <button
                        onClick={() => handlePreview(theme)}
                        className="px-4 py-2 bg-white text-gray-900 rounded-lg hover:bg-gray-100 flex items-center gap-2"
                      >
                        <Eye className="w-4 h-4" />
                        Preview
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">{theme.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{theme.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">{theme.category}</span>
                      <span className="px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded-full">{theme.style}</span>
                    </div>
                    <Link
                      to={`/editor/new?theme=${theme.id}`}
                      className="block w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center font-medium"
                    >
                      Use This Theme
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Themes Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {selectedCategory !== 'All' ? `${selectedCategory} Themes` : 'All Themes'}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {filteredThemes.map(theme => (
              <div key={theme.id} className="bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="relative aspect-video bg-gray-100 overflow-hidden">
                  <img 
                    src={theme.thumbnail} 
                    alt={theme.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <button
                      onClick={() => handlePreview(theme)}
                      className="px-4 py-2 bg-white text-gray-900 rounded-lg hover:bg-gray-100 flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      Preview
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">{theme.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{theme.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">{theme.category}</span>
                    <span className="px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded-full">{theme.style}</span>
                  </div>
                  <div className="text-xs text-gray-500 mb-4">
                    Includes: {theme.pages.join(', ')}
                  </div>
                  <Link
                    to={`/editor/new?theme=${theme.id}`}
                    className="block w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center font-medium"
                  >
                    Use This Theme
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredThemes.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Filter className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No themes found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your filters or search query</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedStyle('All');
                  setSearchQuery('');
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Preview Modal */}
      {showPreview && previewTheme && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{previewTheme.name}</h2>
                <p className="text-gray-600">{previewTheme.description}</p>
              </div>
              <button
                onClick={() => setShowPreview(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-auto p-6 bg-gray-50">
              <div className="aspect-video bg-white rounded-lg shadow-lg overflow-hidden mb-6">
                <img 
                  src={previewTheme.thumbnail} 
                  alt={previewTheme.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Theme Details</h3>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-gray-600">Category:</dt>
                      <dd className="font-medium">{previewTheme.category}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-600">Industry:</dt>
                      <dd className="font-medium">{previewTheme.industry}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-600">Style:</dt>
                      <dd className="font-medium">{previewTheme.style}</dd>
                    </div>
                  </dl>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Included Pages</h3>
                  <ul className="space-y-2">
                    {previewTheme.pages.map((page: string) => (
                      <li key={page} className="flex items-center gap-2 text-sm">
                        <ArrowRight className="w-4 h-4 text-blue-600" />
                        {page}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="p-6 border-t bg-white flex gap-3">
              <button
                onClick={() => setShowPreview(false)}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
              >
                Close
              </button>
              <Link
                to={`/editor/new?theme=${previewTheme.id}`}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center font-medium"
              >
                Use This Theme
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
