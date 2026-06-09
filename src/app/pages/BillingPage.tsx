import { Link } from 'react-router';
import { 
  Zap, 
  Settings, 
  CreditCard, 
  Check, 
  Download,
  Calendar,
  DollarSign,
  TrendingUp,
  Users,
  Globe
} from 'lucide-react';

export function BillingPage() {
  const currentPlan = 'free';
  const trialEndsAt = 'May 6, 2026';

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
              <Link to="/billing" className="text-gray-900 font-medium">Billing</Link>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Billing & Subscription</h1>
          <p className="text-gray-600">Manage your plan, payment methods, and billing history</p>
        </div>

        {/* Trial Status Banner */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-6 mb-8 text-white">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5" />
                <span className="font-semibold">Trial Ending Soon</span>
              </div>
              <p className="text-orange-100 mb-4">
                Your free trial expires on {trialEndsAt}. Upgrade now to keep your websites online.
              </p>
              <button className="px-6 py-2 bg-white text-orange-600 rounded-lg hover:bg-gray-100 font-medium">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Current Plan */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Current Plan</h2>
              
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">Free Trial</div>
                  <div className="text-gray-600">Expires {trialEndsAt}</div>
                </div>
                <div className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                  Trial
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Websites</div>
                  <div className="text-2xl font-bold text-gray-900">3 / Unlimited</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Storage Used</div>
                  <div className="text-2xl font-bold text-gray-900">1.2 GB</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Bandwidth</div>
                  <div className="text-2xl font-bold text-gray-900">8.4 GB</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Monthly Visitors</div>
                  <div className="text-2xl font-bold text-gray-900">2,450</div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">All professional themes</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">AI Content Assistant</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Platform hosting with SSL</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Email support</span>
                </div>
              </div>

              <button className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                Choose a Plan
              </button>
            </div>

            {/* Subscription Plans */}
            <div className="bg-white rounded-xl border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Choose Your Plan</h2>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 transition-colors">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Starter</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-gray-900">$9</span>
                    <span className="text-gray-600">/month</span>
                  </div>
                  <ul className="space-y-3 mb-6 text-sm">
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>1 Website</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>All Themes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>10 GB Storage</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>50 GB Bandwidth</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>SSL Certificate</span>
                    </li>
                  </ul>
                  <button className="w-full px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
                    Select Plan
                  </button>
                </div>

                <div className="border-2 border-blue-600 rounded-xl p-6 relative bg-blue-50">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                    POPULAR
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Professional</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-gray-900">$29</span>
                    <span className="text-gray-600">/month</span>
                  </div>
                  <ul className="space-y-3 mb-6 text-sm">
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>5 Websites</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>All Themes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>50 GB Storage</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>200 GB Bandwidth</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>Priority Support</span>
                    </li>
                  </ul>
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                    Select Plan
                  </button>
                </div>

                <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 transition-colors">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Enterprise</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-gray-900">$99</span>
                    <span className="text-gray-600">/month</span>
                  </div>
                  <ul className="space-y-3 mb-6 text-sm">
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>Unlimited Sites</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>Custom Themes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>Unlimited Storage</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>Unlimited Bandwidth</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>24/7 Support</span>
                    </li>
                  </ul>
                  <button className="w-full px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
                    Select Plan
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Payment Method */}
            <div className="bg-white rounded-xl border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Payment Method</h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm">
                  Edit
                </button>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <CreditCard className="w-8 h-8 text-gray-400" />
                <div>
                  <div className="font-medium text-gray-900">No card on file</div>
                  <div className="text-sm text-gray-600">Add a payment method</div>
                </div>
              </div>
              <button className="w-full mt-4 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium">
                Add Payment Method
              </button>
            </div>

            {/* Usage Stats */}
            <div className="bg-white rounded-xl border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">This Month</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Storage</span>
                    <span className="font-medium">1.2 / 10 GB</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '12%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Bandwidth</span>
                    <span className="font-medium">8.4 / 50 GB</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '17%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Globe className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">3</div>
                    <div className="text-sm text-gray-600">Active Sites</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">2.4K</div>
                    <div className="text-sm text-gray-600">Visitors/mo</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">+24%</div>
                    <div className="text-sm text-gray-600">Growth</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Billing History */}
        <div className="bg-white rounded-xl border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Billing History</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Description</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-600">Invoice</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">Apr 1, 2026</td>
                  <td className="py-3 px-4 text-sm text-gray-900">Trial Started</td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">$0.00</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                      Active
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1 ml-auto">
                      <Download className="w-4 h-4" />
                      Receipt
                    </button>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-600" colSpan={5}>
                    No previous invoices
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
