import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface ReportData {
  period: string;
  donations: number;
  amount: number;
  donors: number;
  projects: number;
}

interface ProjectPerformance {
  id: string;
  name: string;
  category: string;
  raised: number;
  goal: number;
  donors: number;
  completion: number;
  averageDonation: number;
}

interface DonorDemographic {
  ageGroup: string;
  percentage: number;
  count: number;
  averageDonation: number;
}

const ReportsPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [selectedReport, setSelectedReport] = useState<'overview' | 'projects' | 'donors' | 'financial'>('overview');

  // Données de démonstration
  const monthlyData: ReportData[] = [
    { period: 'Jan 2024', donations: 45, amount: 12500, donors: 38, projects: 3 },
    { period: 'Feb 2024', donations: 52, amount: 14200, donors: 42, projects: 3 },
    { period: 'Mar 2024', donations: 38, amount: 9800, donors: 35, projects: 4 },
    { period: 'Apr 2024', donations: 67, amount: 18900, donors: 54, projects: 4 },
    { period: 'May 2024', donations: 74, amount: 21300, donors: 61, projects: 5 },
    { period: 'Jun 2024', donations: 82, amount: 24700, donors: 68, projects: 5 },
    { period: 'Jul 2024', donations: 91, amount: 28400, donors: 75, projects: 6 },
    { period: 'Aug 2024', donations: 88, amount: 26800, donors: 71, projects: 6 },
    { period: 'Sep 2024', donations: 95, amount: 31200, donors: 78, projects: 6 },
    { period: 'Oct 2024', donations: 103, amount: 35600, donors: 85, projects: 7 },
    { period: 'Nov 2024', donations: 118, amount: 42100, donors: 92, projects: 7 },
    { period: 'Dec 2024', donations: 134, amount: 48900, donors: 105, projects: 8 }
  ];

  const projectPerformance: ProjectPerformance[] = [
    {
      id: '1',
      name: 'School Construction Project',
      category: 'Education',
      raised: 18750,
      goal: 25000,
      donors: 89,
      completion: 75,
      averageDonation: 210
    },
    {
      id: '2',
      name: 'Clean Water Initiative',
      category: 'Health',
      raised: 12300,
      goal: 15000,
      donors: 67,
      completion: 82,
      averageDonation: 183
    },
    {
      id: '3',
      name: 'Emergency Food Relief',
      category: 'Emergency',
      raised: 8500,
      goal: 8500,
      donors: 45,
      completion: 100,
      averageDonation: 189
    },
    {
      id: '4',
      name: 'Medical Equipment Fund',
      category: 'Health',
      raised: 3200,
      goal: 10000,
      donors: 23,
      completion: 32,
      averageDonation: 139
    }
  ];

  const donorDemographics: DonorDemographic[] = [
    { ageGroup: 'Age 18-24', percentage: 15, count: 35, averageDonation: 85 },
    { ageGroup: 'Age 25-34', percentage: 45, count: 105, averageDonation: 165 },
    { ageGroup: 'Age 35-44', percentage: 32, count: 75, averageDonation: 245 },
    { ageGroup: 'Age 45-54', percentage: 23, count: 54, averageDonation: 320 },
    { ageGroup: 'Age 55+', percentage: 18, count: 42, averageDonation: 420 }
  ];

  const currentMonthStats = {
    totalRaised: 48900,
    totalDonations: 134,
    newDonors: 13,
    averageDonation: 365,
    recurringDonations: 45,
    projectsCompleted: 1,
    growthRate: 15.2
  };

  const generateReport = (type: string) => {
    // Simulation de génération de rapport
    const link = document.createElement('a');
    link.href = `data:text/plain;charset=utf-8,${type} Report - Generated on ${new Date().toLocaleDateString()}`;
    link.download = `${type.toLowerCase()}-report-${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Education': return 'bg-blue-100 text-blue-800';
      case 'Health': return 'bg-green-100 text-green-800';
      case 'Emergency': return 'bg-red-100 text-red-800';
      case 'Environment': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link to="/association/dashboard" className="text-blue-600 hover:text-blue-800">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <h1 className="text-2xl font-bold text-gray-800">Reports & Analytics</h1>
            </div>
            <div className="flex space-x-3">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
              <button
                onClick={() => generateReport('Financial')}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Export Report</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: '📊' },
              { id: 'projects', label: 'Projects', icon: '🎯' },
              { id: 'donors', label: 'Donors', icon: '👥' },
              { id: 'financial', label: 'Financial', icon: '💰' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedReport(tab.id as any)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  selectedReport === tab.id
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Report */}
        {selectedReport === 'overview' && (
          <div className="space-y-8">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">€{currentMonthStats.totalRaised.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Total Raised</p>
                    <div className="flex items-center mt-1">
                      <svg className="w-4 h-4 text-green-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      <span className="text-xs text-green-600">+{currentMonthStats.growthRate}%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h2m0 0h6m-6 0V9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{currentMonthStats.totalDonations}</p>
                    <p className="text-sm text-gray-600">Total Donations</p>
                    <div className="flex items-center mt-1">
                      <span className="text-xs text-gray-500">{currentMonthStats.recurringDonations} recurring</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{currentMonthStats.newDonors}</p>
                    <p className="text-sm text-gray-600">New Donors</p>
                    <div className="flex items-center mt-1">
                      <span className="text-xs text-gray-500">This month</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">€{currentMonthStats.averageDonation}</p>
                    <p className="text-sm text-gray-600">Average Donation</p>
                    <div className="flex items-center mt-1">
                      <span className="text-xs text-gray-500">Per transaction</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Monthly Trends Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Donation Trends</h3>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    <p>Monthly donation trends chart</p>
                    <p className="text-sm">Integration with Chart.js</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Donor Demographics</h3>
                <div className="space-y-4">
                  {donorDemographics.map((demo, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">{demo.ageGroup}</span>
                        <span className="font-medium">{demo.percentage}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full">
                        <div
                          className="h-2 bg-blue-500 rounded-full"
                          style={{ width: `${demo.percentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>{demo.count} donors</span>
                        <span>Avg: €{demo.averageDonation}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Projects Report */}
        {selectedReport === 'projects' && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Project Performance</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Raised</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donors</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Donation</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Performance</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {projectPerformance.map((project) => (
                      <tr key={project.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{project.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(project.category)}`}>
                            {project.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 rounded-full h-2 mr-3">
                              <div
                                className="bg-green-500 h-2 rounded-full"
                                style={{ width: `${project.completion}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium text-gray-900">{project.completion}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">€{project.raised.toLocaleString()}</div>
                          <div className="text-xs text-gray-500">of €{project.goal.toLocaleString()}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {project.donors}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          €{project.averageDonation}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {project.completion >= 80 ? (
                              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                              </svg>
                            ) : project.completion >= 50 ? (
                              <svg className="w-5 h-5 text-yellow-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            ) : (
                              <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            )}
                            <span className="text-sm text-gray-600">
                              {project.completion >= 80 ? 'Excellent' : 
                               project.completion >= 50 ? 'Good' : 'Needs Attention'}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Project Insights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Top Performing Project</h4>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">Clean Water Initiative</div>
                  <div className="text-sm text-gray-600 mt-1">82% completion rate</div>
                  <div className="text-xs text-gray-500 mt-2">€12,300 raised from 67 donors</div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Most Popular Category</h4>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">Education</div>
                  <div className="text-sm text-gray-600 mt-1">35% of all donations</div>
                  <div className="text-xs text-gray-500 mt-2">€18,750 total raised</div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Projects Completed</h4>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">1</div>
                  <div className="text-sm text-gray-600 mt-1">This month</div>
                  <div className="text-xs text-gray-500 mt-2">Emergency Food Relief</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Donors Report */}
        {selectedReport === 'donors' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Total Donors</h4>
                <div className="text-3xl font-bold text-blue-600">234</div>
                <div className="text-sm text-gray-600 mt-1">+13 this month</div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Active Donors</h4>
                <div className="text-3xl font-bold text-green-600">189</div>
                <div className="text-sm text-gray-600 mt-1">81% retention rate</div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Recurring Donors</h4>
                <div className="text-3xl font-bold text-purple-600">45</div>
                <div className="text-sm text-gray-600 mt-1">19% of total</div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Avg Lifetime Value</h4>
                <div className="text-3xl font-bold text-orange-600">€487</div>
                <div className="text-sm text-gray-600 mt-1">Per donor</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Donor Segments</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">Major Donors</div>
                      <div className="text-sm text-gray-600">€500+ donations</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">28</div>
                      <div className="text-xs text-gray-500">12%</div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">Regular Donors</div>
                      <div className="text-sm text-gray-600">€100-€499</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-blue-600">89</div>
                      <div className="text-xs text-gray-500">38%</div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">Small Donors</div>
                      <div className="text-sm text-gray-600">€25-€99</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-purple-600">117</div>
                      <div className="text-xs text-gray-500">50%</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Geographic Distribution</h4>
                <div className="space-y-3">
                  {[
                    { country: 'Morocco', percentage: 65, donors: 152 },
                    { country: 'France', percentage: 20, donors: 47 },
                    { country: 'Spain', percentage: 8, donors: 19 },
                    { country: 'Germany', percentage: 4, donors: 9 },
                    { country: 'Others', percentage: 3, donors: 7 }
                  ].map((geo, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">{geo.country}</span>
                        <span className="font-medium">{geo.donors} donors</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full">
                        <div
                          className="h-2 bg-green-500 rounded-full"
                          style={{ width: `${geo.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Financial Report */}
        {selectedReport === 'financial' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Total Revenue</h4>
                <div className="text-3xl font-bold text-green-600">€42,750</div>
                <div className="text-sm text-gray-600 mt-1">This month</div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Processing Fees</h4>
                <div className="text-3xl font-bold text-red-600">€1,283</div>
                <div className="text-sm text-gray-600 mt-1">3% of revenue</div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Net Amount</h4>
                <div className="text-3xl font-bold text-blue-600">€41,467</div>
                <div className="text-sm text-gray-600 mt-1">Available funds</div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Funds Allocated</h4>
                <div className="text-3xl font-bold text-purple-600">€38,200</div>
                <div className="text-sm text-gray-600 mt-1">92% deployed</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Revenue by Payment Method</h4>
                <div className="space-y-4">
                  {[
                    { method: 'Credit Card', amount: 25400, percentage: 59 },
                    { method: 'PayPal', amount: 10200, percentage: 24 },
                    { method: 'Bank Transfer', amount: 5150, percentage: 12 },
                    { method: 'Mobile Money', amount: 2000, percentage: 5 }
                  ].map((payment, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">{payment.method}</span>
                        <span className="font-medium">€{payment.amount.toLocaleString()}</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full">
                        <div
                          className="h-2 bg-blue-500 rounded-full"
                          style={{ width: `${payment.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Monthly Financial Summary</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-gray-600">Gross Revenue</span>
                    <span className="font-semibold text-green-600">€42,750</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-gray-600">Payment Processing</span>
                    <span className="font-semibold text-red-600">-€1,283</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-gray-600">Platform Fee</span>
                    <span className="font-semibold text-red-600">-€427</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-gray-600">Administrative</span>
                    <span className="font-semibold text-red-600">-€340</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-lg font-medium text-gray-900">Net Revenue</span>
                    <span className="text-lg font-bold text-green-600">€40,700</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h4 className="text-lg font-medium text-gray-900 mb-4">Fund Allocation by Project</h4>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Project</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Allocated</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Spent</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Remaining</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Utilization</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {[
                      { name: 'School Construction', allocated: 18750, spent: 12400, remaining: 6350, utilization: 66 },
                      { name: 'Clean Water Initiative', allocated: 12300, spent: 8200, remaining: 4100, utilization: 67 },
                      { name: 'Emergency Food Relief', allocated: 8500, spent: 8500, remaining: 0, utilization: 100 },
                      { name: 'Medical Equipment', allocated: 3200, spent: 1800, remaining: 1400, utilization: 56 }
                    ].map((project, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{project.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">€{project.allocated.toLocaleString()}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">€{project.spent.toLocaleString()}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">€{project.remaining.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 rounded-full h-2 mr-3">
                              <div
                                className="bg-green-500 h-2 rounded-full"
                                style={{ width: `${project.utilization}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-900">{project.utilization}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportsPage;