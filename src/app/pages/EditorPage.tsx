import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { 
  ArrowLeft, 
  Save, 
  Eye, 
  Monitor, 
  Smartphone, 
  Tablet,
  Sparkles,
  Type,
  Palette,
  Image as ImageIcon,
  Layout,
  Settings
} from 'lucide-react';

export function EditorPage() {
  const { siteId } = useParams();
  const [selectedPage, setSelectedPage] = useState('Home');
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'style' | 'images'>('content');

  // Mock content state
  const [content, setContent] = useState({
    heroTitle: 'Build Your Dream Website Today',
    heroSubtitle: 'Create professional websites in minutes without any coding knowledge.',
    heroButtonText: 'Get Started Free',
    aboutTitle: 'About Our Company',
    aboutText: 'We help businesses establish their online presence with beautiful, functional websites.',
  });

  const [style, setStyle] = useState({
    primaryColor: '#3B82F6',
    secondaryColor: '#8B5CF6',
    fontFamily: 'Inter',
  });

  const pages = ['Home', 'About', 'Services', 'Contact'];

  const viewModeClass = {
    desktop: 'w-full',
    tablet: 'w-[768px]',
    mobile: 'w-[375px]',
  };

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Top Bar */}
      <div className="bg-gray-800 border-b border-gray-700 h-16 flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Link 
            to="/dashboard"
            className="text-gray-400 hover:text-white flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </Link>
          <div className="h-6 w-px bg-gray-700"></div>
          <div className="text-white font-semibold">My Business Site</div>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-gray-300 hover:text-white flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Preview
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Changes
          </button>
          <Link
            to={`/deployment/${siteId}`}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Publish
          </Link>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Editor Controls */}
        <div className="w-80 bg-gray-800 border-r border-gray-700 flex flex-col overflow-hidden">
          {/* Page Selector */}
          <div className="p-4 border-b border-gray-700">
            <label className="text-sm text-gray-400 mb-2 block">Editing Page</label>
            <select
              value={selectedPage}
              onChange={(e) => setSelectedPage(e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {pages.map(page => (
                <option key={page} value={page}>{page}</option>
              ))}
            </select>
          </div>

          {/* Editor Tabs */}
          <div className="flex border-b border-gray-700">
            <button
              onClick={() => setActiveTab('content')}
              className={`flex-1 px-4 py-3 text-sm font-medium ${
                activeTab === 'content'
                  ? 'text-white bg-gray-700'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Type className="w-4 h-4 mx-auto mb-1" />
              Content
            </button>
            <button
              onClick={() => setActiveTab('style')}
              className={`flex-1 px-4 py-3 text-sm font-medium ${
                activeTab === 'style'
                  ? 'text-white bg-gray-700'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Palette className="w-4 h-4 mx-auto mb-1" />
              Style
            </button>
            <button
              onClick={() => setActiveTab('images')}
              className={`flex-1 px-4 py-3 text-sm font-medium ${
                activeTab === 'images'
                  ? 'text-white bg-gray-700'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <ImageIcon className="w-4 h-4 mx-auto mb-1" />
              Images
            </button>
          </div>

          {/* Editor Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {activeTab === 'content' && (
              <div className="space-y-6">
                {/* AI Assistant Banner */}
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-white font-semibold mb-1">AI Content Assistant</div>
                      <div className="text-purple-100 text-sm mb-3">
                        Let AI help you write professional content
                      </div>
                      <button
                        onClick={() => setShowAIAssistant(true)}
                        className="px-3 py-1.5 bg-white text-purple-600 rounded text-sm font-medium hover:bg-purple-50"
                      >
                        Try AI Assistant
                      </button>
                    </div>
                  </div>
                </div>

                {/* Content Fields */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Hero Title</label>
                  <input
                    type="text"
                    value={content.heroTitle}
                    onChange={(e) => setContent({ ...content, heroTitle: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Hero Subtitle</label>
                  <textarea
                    value={content.heroSubtitle}
                    onChange={(e) => setContent({ ...content, heroSubtitle: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Button Text</label>
                  <input
                    type="text"
                    value={content.heroButtonText}
                    onChange={(e) => setContent({ ...content, heroButtonText: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="border-t border-gray-700 pt-6">
                  <h3 className="text-white font-semibold mb-4">About Section</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-gray-400 mb-2 block">Section Title</label>
                      <input
                        type="text"
                        value={content.aboutTitle}
                        onChange={(e) => setContent({ ...content, aboutTitle: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="text-sm text-gray-400 mb-2 block">Section Text</label>
                      <textarea
                        value={content.aboutText}
                        onChange={(e) => setContent({ ...content, aboutText: e.target.value })}
                        rows={4}
                        className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'style' && (
              <div className="space-y-6">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Primary Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={style.primaryColor}
                      onChange={(e) => setStyle({ ...style, primaryColor: e.target.value })}
                      className="w-12 h-12 rounded-lg border border-gray-600 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={style.primaryColor}
                      onChange={(e) => setStyle({ ...style, primaryColor: e.target.value })}
                      className="flex-1 px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Secondary Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={style.secondaryColor}
                      onChange={(e) => setStyle({ ...style, secondaryColor: e.target.value })}
                      className="w-12 h-12 rounded-lg border border-gray-600 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={style.secondaryColor}
                      onChange={(e) => setStyle({ ...style, secondaryColor: e.target.value })}
                      className="flex-1 px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Font Family</label>
                  <select
                    value={style.fontFamily}
                    onChange={(e) => setStyle({ ...style, fontFamily: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Inter">Inter</option>
                    <option value="Roboto">Roboto</option>
                    <option value="Poppins">Poppins</option>
                    <option value="Montserrat">Montserrat</option>
                    <option value="Playfair Display">Playfair Display</option>
                    <option value="Lora">Lora</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-gray-700">
                  <button className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600">
                    Reset to Theme Defaults
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'images' && (
              <div className="space-y-6">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Hero Background</label>
                  <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-blue-500 cursor-pointer">
                    <ImageIcon className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                    <div className="text-white mb-1">Click to upload image</div>
                    <div className="text-sm text-gray-400">or drag and drop</div>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Logo</label>
                  <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-blue-500 cursor-pointer">
                    <ImageIcon className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                    <div className="text-white mb-1">Click to upload logo</div>
                    <div className="text-sm text-gray-400">PNG or SVG recommended</div>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">About Section Image</label>
                  <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-blue-500 cursor-pointer">
                    <ImageIcon className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                    <div className="text-white mb-1">Click to upload image</div>
                    <div className="text-sm text-gray-400">Recommended: 800x600px</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center - Preview Area */}
        <div className="flex-1 flex flex-col bg-gray-900 overflow-hidden">
          {/* Preview Controls */}
          <div className="bg-gray-800 border-b border-gray-700 h-14 flex items-center justify-center gap-2">
            <button
              onClick={() => setViewMode('desktop')}
              className={`p-2 rounded ${
                viewMode === 'desktop'
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
              title="Desktop view"
            >
              <Monitor className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('tablet')}
              className={`p-2 rounded ${
                viewMode === 'tablet'
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
              title="Tablet view"
            >
              <Tablet className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('mobile')}
              className={`p-2 rounded ${
                viewMode === 'mobile'
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
              title="Mobile view"
            >
              <Smartphone className="w-5 h-5" />
            </button>
          </div>

          {/* Preview Frame */}
          <div className="flex-1 overflow-auto p-8 flex justify-center">
            <div className={`${viewModeClass[viewMode]} bg-white shadow-2xl transition-all duration-300 overflow-hidden`}>
              {/* Mock Website Preview */}
              <div className="min-h-screen">
                {/* Hero Section */}
                <div 
                  className="relative py-20 px-6"
                  style={{ 
                    background: `linear-gradient(135deg, ${style.primaryColor} 0%, ${style.secondaryColor} 100%)`,
                    fontFamily: style.fontFamily 
                  }}
                >
                  <div className="max-w-4xl mx-auto text-center text-white">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                      {content.heroTitle}
                    </h1>
                    <p className="text-xl mb-8 opacity-90">
                      {content.heroSubtitle}
                    </p>
                    <button className="px-8 py-4 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100">
                      {content.heroButtonText}
                    </button>
                  </div>
                </div>

                {/* About Section */}
                <div className="py-20 px-6" style={{ fontFamily: style.fontFamily }}>
                  <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                      {content.aboutTitle}
                    </h2>
                    <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
                      {content.aboutText}
                    </p>
                  </div>
                </div>

                {/* Features Section */}
                <div className="py-20 px-6 bg-gray-50" style={{ fontFamily: style.fontFamily }}>
                  <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                      Our Services
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
                          <div 
                            className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center"
                            style={{ backgroundColor: `${style.primaryColor}20` }}
                          >
                            <Layout className="w-6 h-6" style={{ color: style.primaryColor }} />
                          </div>
                          <h3 className="font-semibold text-lg mb-2">Service {i}</h3>
                          <p className="text-gray-600 text-sm">
                            Professional service description goes here
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Layers/Structure (Optional) */}
        <div className="w-64 bg-gray-800 border-l border-gray-700 p-4 hidden xl:block">
          <div className="flex items-center gap-2 mb-4">
            <Layout className="w-5 h-5 text-gray-400" />
            <h3 className="text-white font-semibold">Page Structure</h3>
          </div>
          <div className="space-y-1 text-sm">
            <div className="px-3 py-2 bg-gray-700 text-white rounded">Hero Section</div>
            <div className="px-3 py-2 text-gray-400 hover:bg-gray-700 hover:text-white rounded cursor-pointer">
              About Section
            </div>
            <div className="px-3 py-2 text-gray-400 hover:bg-gray-700 hover:text-white rounded cursor-pointer">
              Features Section
            </div>
            <div className="px-3 py-2 text-gray-400 hover:bg-gray-700 hover:text-white rounded cursor-pointer">
              Contact Form
            </div>
            <div className="px-3 py-2 text-gray-400 hover:bg-gray-700 hover:text-white rounded cursor-pointer">
              Footer
            </div>
          </div>
        </div>
      </div>

      {/* AI Assistant Modal */}
      {showAIAssistant && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">AI Content Assistant</h2>
                  <p className="text-sm text-gray-600">Generate and improve your content</p>
                </div>
              </div>
              <button
                onClick={() => setShowAIAssistant(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What would you like AI to help with?
                </label>
                <textarea
                  placeholder="E.g., Write a professional about section for my consulting business..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-blue-500 text-left">
                  <div className="font-semibold text-gray-900 mb-1">Improve Text</div>
                  <div className="text-sm text-gray-600">Make it more professional</div>
                </button>
                <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-blue-500 text-left">
                  <div className="font-semibold text-gray-900 mb-1">SEO Optimize</div>
                  <div className="text-sm text-gray-600">Add keywords & meta tags</div>
                </button>
                <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-blue-500 text-left">
                  <div className="font-semibold text-gray-900 mb-1">Expand Content</div>
                  <div className="text-sm text-gray-600">Add more detail</div>
                </button>
                <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-blue-500 text-left">
                  <div className="font-semibold text-gray-900 mb-1">Simplify</div>
                  <div className="text-sm text-gray-600">Make it easier to read</div>
                </button>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAIAssistant(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:opacity-90">
                  Generate with AI
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
