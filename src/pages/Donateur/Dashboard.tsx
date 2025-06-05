// src/pages/Donateur/Dashboard.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Users, 
  Building2, 
  Trophy, 
  Bell, 
  Search, 
  BarChart3, 
  User,
  Settings,
  LogOut,
  ChevronDown,
  Menu
} from 'lucide-react';

interface DonationStats {
  totalDonated: number;
  livesImpacted: number;
  organizationsSupported: number;
  impactScore: number;
}

interface RecentDonation {
  id: number;
  organization: string;
  project: string;
  amount: number;
  impact: string;
  date: string;
  status: 'completed' | 'processing' | 'pending';
}

const DonateurDashboard: React.FC = () => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const stats: DonationStats = {
    totalDonated: 2450,
    livesImpacted: 18,
    organizationsSupported: 5,
    impactScore: 85
  };

  const recentDonations: RecentDonation[] = [
    {
      id: 1,
      organization: "Education First",
      project: "School Construction in Rural Areas",
      amount: 500,
      impact: "Helped build 1 classroom for 30 children",
      date: "15/12/2024",
      status: 'completed'
    },
    {
      id: 2,
      organization: "Clean Water Initiative",
      project: "Water Wells in Morocco",
      amount: 300,
      impact: "Provided clean water access for 50 families",
      date: "10/12/2024",
      status: 'completed'
    },
    {
      id: 3,
      organization: "Health for All",
      project: "Mobile Medical Clinics",
      amount: 200,
      impact: "Funded 20 medical consultations",
      date: "05/12/2024",
      status: 'processing'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'completed';
      case 'processing': return 'processing';
      case 'pending': return 'pending';
      default: return status;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo et Navigation */}
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gifall-green rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">W</span>
                </div>
                <span className="text-xl font-bold text-gray-900">
                  We<span className="text-gifall-green">Care</span>
                </span>
              </div>
              
              <nav className="hidden md:flex space-x-6">
                <Link 
                  to="/donateur/dashboard" 
                  className="text-gifall-green font-medium hover:text-green-700 transition-colors"
                >
                  Dashboard
                </Link>
                <Link 
                  to="/donateur/dons/nouveau" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Make Donation
                </Link>
                <Link 
                  to="/donateur/dons/historique" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  History
                </Link>
                <Link 
                  to="/donateur/browse-causes" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Browse Causes
                </Link>
              </nav>
            </div>

            {/* Profile Section */}
            <div className="flex items-center space-x-4">
              {/* Notification Bell */}
              <button className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
              </button>

              {/* Profile Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium text-sm">JD</span>
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-medium text-gray-900">John Doe</p>
                    <p className="text-xs text-gray-500">Donor</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </button>

                {/* Dropdown Menu */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50">
                    <Link
                      to="/donateur/profil"
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => setShowProfileMenu(false)}
                    >
                      <User className="h-4 w-4" />
                      <span>Mon Profil</span>
                    </Link>
                    <Link
                      to="/donateur/impact"
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => setShowProfileMenu(false)}
                    >
                      <BarChart3 className="h-4 w-4" />
                      <span>Impact Report</span>
                    </Link>
                    <div className="border-t border-gray-100 my-1"></div>
                    <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors w-full text-left">
                      <Settings className="h-4 w-4" />
                      <span>Paramètres</span>
                    </button>
                    <button className="flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left">
                      <LogOut className="h-4 w-4" />
                      <span>Déconnexion</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button className="md:hidden p-2 text-gray-600 hover:text-gray-900">
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, John! 👋
          </h1>
          <p className="text-lg text-gray-600">
            Thank you for making a difference. Here's your impact summary.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Donated */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Donated</p>
                <p className="text-2xl font-bold text-gray-900">€{stats.totalDonated.toLocaleString()}</p>
                <p className="text-xs text-gray-500">12 donations</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Heart className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          {/* Lives Impacted */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Lives Impacted</p>
                <p className="text-2xl font-bold text-gray-900">{stats.livesImpacted}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>

          {/* Organizations Supported */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Organizations Supported</p>
                <p className="text-2xl font-bold text-gray-900">{stats.organizationsSupported}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Building2 className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          {/* Impact Score */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Impact Score</p>
                <p className="text-2xl font-bold text-gray-900">{stats.impactScore}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Trophy className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Donations */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">Recent Donations</h2>
                  <Link 
                    to="/donateur/dons/historique"
                    className="text-gifall-green hover:text-green-700 font-medium text-sm transition-colors"
                  >
                    View All →
                  </Link>
                </div>
              </div>
              <div className="p-6 space-y-4">
                {recentDonations.map((donation) => (
                  <div key={donation.id} className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-medium text-gray-900">{donation.organization}</h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(donation.status)}`}>
                          {getStatusText(donation.status)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{donation.project}</p>
                      <p className="text-sm text-green-700 font-medium mb-1">
                        <strong>Impact:</strong> {donation.impact}
                      </p>
                      <p className="text-xs text-gray-500">{donation.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-gifall-green">€{donation.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
              <div className="space-y-4">
                <Link
                  to="/donateur/dons/nouveau"
                  className="w-full bg-gifall-green text-white px-4 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Heart className="h-5 w-5" />
                  <span>Donate Now</span>
                </Link>
                
                <Link
                  to="/donateur/browse-causes"
                  className="w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                >
                  <Search className="h-5 w-5" />
                  <span>Browse Causes</span>
                </Link>
                
                <Link
                  to="/donateur/impact"
                  className="w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                >
                  <BarChart3 className="h-5 w-5" />
                  <span>Impact Report</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DonateurDashboard;