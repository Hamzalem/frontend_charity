// src/pages/Association/Dashboard.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface OrganizationStats {
  totalRaised: number;
  activeDonors: number;
  activeProjects: number;
  completedProjects: number;
}

interface Project {
  id: number;
  title: string;
  description: string;
  goal: number;
  raised: number;
  progress: number;
  donors: number;
  status: 'active' | 'completed' | 'paused';
  createdDate: string;
  deadline: string;
}

interface RecentDonation {
  id: number;
  donorName: string;
  amount: number;
  projectTitle: string;
  date: string;
  message?: string;
}

export const AssociationDashboard: React.FC = () => {
  const [organization] = useState({
    name: 'Hope Foundation',
    email: 'contact@hopefoundation.org',
    status: 'verified',
    joinDate: '2023-01-15'
  });

  const [stats] = useState<OrganizationStats>({
    totalRaised: 45780,
    activeDonors: 234,
    activeProjects: 3,
    completedProjects: 8
  });

  const [projects] = useState<Project[]>([
    {
      id: 1,
      title: 'School Construction Project',
      description: 'Building a new school in rural Morocco to provide education for 200+ children',
      goal: 25000,
      raised: 18750,
      progress: 75,
      donors: 89,
      status: 'active',
      createdDate: '2024-10-01',
      deadline: '2025-03-01'
    },
    {
      id: 2,
      title: 'Clean Water Initiative',
      description: 'Installing water purification systems in 5 villages',
      goal: 15000,
      raised: 12300,
      progress: 82,
      donors: 67,
      status: 'active',
      createdDate: '2024-11-15',
      deadline: '2025-01-30'
    },
    {
      id: 3,
      title: 'Emergency Food Relief',
      description: 'Providing emergency food packages to flood-affected families',
      goal: 8000,
      raised: 8000,
      progress: 100,
      donors: 45,
      status: 'completed',
      createdDate: '2024-09-01',
      deadline: '2024-12-01'
    }
  ]);

  const [recentDonations] = useState<RecentDonation[]>([
    {
      id: 1,
      donorName: 'Anonymous Donor',
      amount: 500,
      projectTitle: 'School Construction Project',
      date: '2024-12-15',
      message: 'Thank you for the amazing work you do!'
    },
    {
      id: 2,
      donorName: 'Sarah Johnson',
      amount: 200,
      projectTitle: 'Clean Water Initiative',
      date: '2024-12-14'
    },
    {
      id: 3,
      donorName: 'Michael Chen',
      amount: 150,
      projectTitle: 'School Construction Project',
      date: '2024-12-13',
      message: 'Education is the key to a better future!'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDaysRemaining = (deadline: string) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center">
                <div className="w-10 h-10 bg-gifall-green rounded-full flex items-center justify-center mr-3">
                  <span className="text-white text-lg font-bold">W</span>
                </div>
                <span className="text-xl font-bold text-gray-800">
                  We<span className="text-gifall-green">Care</span>
                </span>
              </Link>
              <div className="hidden md:flex items-center space-x-6 ml-8">
                <Link to="/association/dashboard" className="text-gifall-green font-semibold">
                  Dashboard
                </Link>
                <Link to="/association/projects" className="text-gray-600 hover:text-gifall-green">
                  Projects
                </Link>
                <Link to="/association/donations" className="text-gray-600 hover:text-gifall-green">
                  Donations
                </Link>
                <Link to="/association/reports" className="text-gray-600 hover:text-gifall-green">
                  Reports
                </Link>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-600 font-medium">Verified</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">🏢</span>
                </div>
                <div className="hidden md:block">
                  <div className="text-sm font-semibold text-gray-800">{organization.name}</div>
                  <div className="text-xs text-gray-500">Organization</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome back, {organization.name}! 🏢
          </h1>
          <p className="text-gray-600">
            Manage your projects and track donations from generous supporters.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">💰</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">€{stats.totalRaised.toLocaleString()}</h3>
                <p className="text-sm text-gray-600">Total Raised</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">👥</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{stats.activeDonors}</h3>
                <p className="text-sm text-gray-600">Active Donors</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">🚀</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{stats.activeProjects}</h3>
                <p className="text-sm text-gray-600">Active Projects</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">✅</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{stats.completedProjects}</h3>
                <p className="text-sm text-gray-600">Completed Projects</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Projects Overview */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">Your Projects</h2>
                <Link 
                  to="/association/projects"
                  className="bg-gifall-green text-white px-4 py-2 rounded-lg font-semibold hover:bg-gifall-green-dark transition-colors text-sm"
                >
                  + New Project
                </Link>
              </div>

              <div className="space-y-6">
                {projects.map((project) => (
                  <div key={project.id} className="border border-gray-200 rounded-lg p-6 hover:border-gifall-green transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-800">{project.title}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                            {project.status}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-semibold text-gray-700">
                          €{project.raised.toLocaleString()} raised of €{project.goal.toLocaleString()}
                        </span>
                        <span className="text-sm text-gray-500">
                          {project.progress}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-gifall-green h-3 rounded-full transition-all duration-300" 
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Project Stats */}
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-4">
                        <span>👥 {project.donors} donors</span>
                        {project.status === 'active' && (
                          <span>
                            ⏰ {getDaysRemaining(project.deadline)} days left
                          </span>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <Link to="/association/projects" className="text-gifall-green hover:text-gifall-green-dark font-medium">
                          Edit
                        </Link>
                        <Link to="/association/projects" className="text-blue-600 hover:text-blue-700 font-medium">
                          View
                        </Link>
                        <Link to="/association/reports" className="text-gray-600 hover:text-gray-700 font-medium">
                          Report
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link
                  to="/association/projects"
                  className="flex items-center p-3 bg-gifall-green text-white rounded-lg hover:bg-gifall-green-dark transition-colors"
                >
                  <span className="mr-3">🚀</span>
                  <span className="font-semibold">Create Project</span>
                </Link>
                <Link
                  to="/association/reports"
                  className="w-full flex items-center p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <span className="mr-3">📊</span>
                  <span className="font-semibold">Generate Report</span>
                </Link>
                <Link
                  to="/association/donations"
                  className="w-full flex items-center p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <span className="mr-3">📧</span>
                  <span className="font-semibold">Message Donors</span>
                </Link>
                <button className="w-full flex items-center p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <span className="mr-3">⚙️</span>
                  <span className="font-semibold">Settings</span>
                </button>
              </div>
            </div>

            {/* Fundraising Progress */}
            <div className="bg-gradient-to-br from-gifall-green to-gifall-green-dark text-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold mb-4">This Month</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">New Donations</span>
                  <span className="font-bold text-xl">€3,240</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">New Donors</span>
                  <span className="font-bold text-xl">23</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Goal Progress</span>
                  <span className="font-bold text-xl">68%</span>
                </div>
                <div className="pt-4 border-t border-white/20">
                  <div className="text-center">
                    <div className="text-sm opacity-90 mb-1">Monthly Target</div>
                    <div className="text-lg font-bold">€5,000</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Organization Info */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Organization Info</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-sm text-gray-600">Verified Organization</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span className="text-sm text-gray-600">Member since {new Date(organization.joinDate).getFullYear()}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                  <span className="text-sm text-gray-600">Profile 95% complete</span>
                </div>
              </div>
              <button className="w-full mt-4 text-gifall-green hover:text-gifall-green-dark font-semibold text-sm">
                Update Profile →
              </button>
            </div>
          </div>
        </div>

        {/* Recent Donations */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Recent Donations</h2>
            <Link 
              to="/association/donations"
              className="text-gifall-green hover:text-gifall-green-dark font-semibold text-sm"
            >
              View All →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Donor</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Project</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Message</th>
                </tr>
              </thead>
              <tbody>
                {recentDonations.map((donation) => (
                  <tr key={donation.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">
                            {donation.donorName.charAt(0)}
                          </span>
                        </div>
                        <span className="font-medium text-gray-800">{donation.donorName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-600">{donation.projectTitle}</td>
                    <td className="py-4 px-4">
                      <span className="font-bold text-gifall-green">€{donation.amount}</span>
                    </td>
                    <td className="py-4 px-4 text-gray-500 text-sm">
                      {new Date(donation.date).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4">
                      {donation.message ? (
                        <span className="text-sm text-gray-600 italic">"{donation.message}"</span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Performance Analytics */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-800">Donation Trends</h3>
              <Link 
                to="/association/reports"
                className="text-gifall-green hover:text-gifall-green-dark font-semibold text-sm"
              >
                View Report →
              </Link>
            </div>
            <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-4xl mb-2">📈</div>
                <p>Chart visualization would go here</p>
                <p className="text-sm">Integration with Chart.js or similar</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-800">Donor Demographics</h3>
              <Link 
                to="/association/reports"
                className="text-gifall-green hover:text-gifall-green-dark font-semibold text-sm"
              >
                Full Analytics →
              </Link>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium">Age 25-34</span>
                </div>
                <span className="text-sm font-bold">45%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium">Age 35-44</span>
                </div>
                <span className="text-sm font-bold">32%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm font-medium">Age 45-54</span>
                </div>
                <span className="text-sm font-bold">23%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8">
          <div className="bg-gradient-to-r from-gifall-green to-blue-600 rounded-xl shadow-lg p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Ready to Launch Your Next Project?</h2>
            <p className="text-lg mb-6 opacity-90">
              Create a new fundraising campaign and start making a difference today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/association/projects"
                className="bg-white text-gifall-green px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Create New Project
              </Link>
              <Link
                to="/association/reports"
                className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:bg-opacity-10 transition-colors"
              >
                View Analytics
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AssociationDashboard;