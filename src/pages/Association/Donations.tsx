import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface Donation {
  id: string;
  donorName: string;
  donorEmail: string;
  donorAvatar: string;
  amount: number;
  project: string;
  projectId: string;
  date: string;
  status: 'completed' | 'pending' | 'processing' | 'failed';
  paymentMethod: string;
  message?: string;
  isAnonymous: boolean;
  isRecurring: boolean;
  frequency?: 'monthly' | 'quarterly' | 'yearly';
  receiptId: string;
  transactionId: string;
}

const DonationsPage: React.FC = () => {
  const [donations] = useState<Donation[]>([
    {
      id: '1',
      donorName: 'Sarah Johnson',
      donorEmail: 'sarah.johnson@email.com',
      donorAvatar: 'S',
      amount: 500,
      project: 'School Construction Project',
      projectId: '1',
      date: '2024-12-15T10:30:00',
      status: 'completed',
      paymentMethod: 'Credit Card',
      message: 'Thank you for the amazing work you do! Education is so important.',
      isAnonymous: false,
      isRecurring: false,
      receiptId: 'RCP-2024-001',
      transactionId: 'TXN-15122024-001'
    },
    {
      id: '2',
      donorName: 'Anonymous Donor',
      donorEmail: 'anonymous@wecare.org',
      donorAvatar: 'A',
      amount: 250,
      project: 'Clean Water Initiative',
      projectId: '2',
      date: '2024-12-14T15:45:00',
      status: 'completed',
      paymentMethod: 'PayPal',
      isAnonymous: true,
      isRecurring: true,
      frequency: 'monthly',
      receiptId: 'RCP-2024-002',
      transactionId: 'TXN-14122024-002'
    },
    {
      id: '3',
      donorName: 'Michael Chen',
      donorEmail: 'michael.chen@email.com',
      donorAvatar: 'M',
      amount: 150,
      project: 'School Construction Project',
      projectId: '1',
      date: '2024-12-13T09:15:00',
      status: 'completed',
      paymentMethod: 'Bank Transfer',
      message: 'Education is the key to a better future!',
      isAnonymous: false,
      isRecurring: false,
      receiptId: 'RCP-2024-003',
      transactionId: 'TXN-13122024-003'
    },
    {
      id: '4',
      donorName: 'Emma Wilson',
      donorEmail: 'emma.wilson@email.com',
      donorAvatar: 'E',
      amount: 100,
      project: 'Emergency Food Relief',
      projectId: '3',
      date: '2024-12-12T14:20:00',
      status: 'processing',
      paymentMethod: 'Credit Card',
      message: 'Hope this helps families in need.',
      isAnonymous: false,
      isRecurring: true,
      frequency: 'quarterly',
      receiptId: 'RCP-2024-004',
      transactionId: 'TXN-12122024-004'
    },
    {
      id: '5',
      donorName: 'David Rodriguez',
      donorEmail: 'david.rodriguez@email.com',
      donorAvatar: 'D',
      amount: 75,
      project: 'Medical Equipment Fund',
      projectId: '4',
      date: '2024-12-11T11:30:00',
      status: 'pending',
      paymentMethod: 'Mobile Money',
      isAnonymous: false,
      isRecurring: false,
      receiptId: 'RCP-2024-005',
      transactionId: 'TXN-11122024-005'
    },
    {
      id: '6',
      donorName: 'Lisa Thompson',
      donorEmail: 'lisa.thompson@email.com',
      donorAvatar: 'L',
      amount: 300,
      project: 'Clean Water Initiative',
      projectId: '2',
      date: '2024-12-10T16:45:00',
      status: 'failed',
      paymentMethod: 'Credit Card',
      message: 'Water is a basic human right.',
      isAnonymous: false,
      isRecurring: false,
      receiptId: 'RCP-2024-006',
      transactionId: 'TXN-10122024-006'
    }
  ]);

  const [filters, setFilters] = useState({
    status: 'all',
    project: 'all',
    paymentMethod: 'all',
    dateRange: 'all',
    minAmount: '',
    maxAmount: '',
    search: ''
  });

  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 
      'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-orange-500'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const filteredDonations = donations.filter(donation => {
    if (filters.status !== 'all' && donation.status !== filters.status) return false;
    if (filters.project !== 'all' && donation.projectId !== filters.project) return false;
    if (filters.paymentMethod !== 'all' && donation.paymentMethod !== filters.paymentMethod) return false;
    if (filters.minAmount && donation.amount < parseFloat(filters.minAmount)) return false;
    if (filters.maxAmount && donation.amount > parseFloat(filters.maxAmount)) return false;
    if (filters.search && !donation.donorName.toLowerCase().includes(filters.search.toLowerCase()) &&
        !donation.project.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  const getDonationStats = () => {
    const totalAmount = donations.filter(d => d.status === 'completed').reduce((sum, d) => sum + d.amount, 0);
    const totalDonations = donations.length;
    const completedDonations = donations.filter(d => d.status === 'completed').length;
    const recurringDonations = donations.filter(d => d.isRecurring).length;
    const averageDonation = completedDonations > 0 ? totalAmount / completedDonations : 0;

    return { totalAmount, totalDonations, completedDonations, recurringDonations, averageDonation };
  };

  const stats = getDonationStats();

  const downloadReceipt = (donation: Donation) => {
    // Simulation du téléchargement de reçu
    const link = document.createElement('a');
    link.href = `data:text/plain;charset=utf-8,Receipt ${donation.receiptId} - ${donation.amount}€ donation to ${donation.project}`;
    link.download = `receipt-${donation.receiptId}.txt`;
    link.click();
  };

  const sendThankYou = (donation: Donation) => {
    alert(`Thank you message sent to ${donation.donorName}!`);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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
              <h1 className="text-2xl font-bold text-gray-800">Donations Management</h1>
            </div>
            <div className="flex space-x-3">
              <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Export Report</span>
              </button>
              <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>Send Thank You</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">€{stats.totalAmount.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total Received</p>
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
                <p className="text-2xl font-bold text-gray-900">{stats.totalDonations}</p>
                <p className="text-sm text-gray-600">Total Donations</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.completedDonations}</p>
                <p className="text-sm text-gray-600">Completed</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.recurringDonations}</p>
                <p className="text-sm text-gray-600">Recurring</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">€{Math.round(stats.averageDonation)}</p>
                <p className="text-sm text-gray-600">Average</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <div className="relative">
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => setFilters({...filters, search: e.target.value})}
                  placeholder="Search donor or project..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="processing">Processing</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project</label>
              <select
                value={filters.project}
                onChange={(e) => setFilters({...filters, project: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Projects</option>
                <option value="1">School Construction</option>
                <option value="2">Clean Water Initiative</option>
                <option value="3">Emergency Food Relief</option>
                <option value="4">Medical Equipment Fund</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Payment</label>
              <select
                value={filters.paymentMethod}
                onChange={(e) => setFilters({...filters, paymentMethod: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Methods</option>
                <option value="Credit Card">Credit Card</option>
                <option value="PayPal">PayPal</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Mobile Money">Mobile Money</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Min Amount</label>
              <input
                type="number"
                value={filters.minAmount}
                onChange={(e) => setFilters({...filters, minAmount: e.target.value})}
                placeholder="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Amount</label>
              <input
                type="number"
                value={filters.maxAmount}
                onChange={(e) => setFilters({...filters, maxAmount: e.target.value})}
                placeholder="∞"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {filteredDonations.length} of {donations.length} donations
            </p>
            <button
              onClick={() => setFilters({
                status: 'all',
                project: 'all',
                paymentMethod: 'all',
                dateRange: 'all',
                minAmount: '',
                maxAmount: '',
                search: ''
              })}
              className="text-green-600 hover:text-green-800 text-sm font-medium"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Donations Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Recent Donations</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredDonations.map((donation) => (
                  <tr key={donation.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium mr-3 ${getAvatarColor(donation.donorAvatar)}`}>
                          {donation.donorAvatar}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900 flex items-center">
                            {donation.donorName}
                            {donation.isAnonymous && (
                              <span className="ml-2 px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">Anonymous</span>
                            )}
                            {donation.isRecurring && (
                              <span className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">Recurring</span>
                            )}
                          </div>
                          <div className="text-sm text-gray-500">{donation.donorEmail}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{donation.project}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">€{donation.amount}</div>
                      {donation.isRecurring && (
                        <div className="text-xs text-gray-500">/{donation.frequency}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(donation.status)}`}>
                        {donation.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {donation.paymentMethod}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(donation.date)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => setSelectedDonation(donation)}
                        className="text-green-600 hover:text-green-900 mr-3"
                      >
                        View
                      </button>
                      {donation.status === 'completed' && (
                        <button
                          onClick={() => downloadReceipt(donation)}
                          className="text-blue-600 hover:text-blue-900 mr-3"
                        >
                          Receipt
                        </button>
                      )}
                      <button
                        onClick={() => sendThankYou(donation)}
                        className="text-purple-600 hover:text-purple-900"
                      >
                        Thank
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredDonations.length === 0 && (
            <div className="p-12 text-center">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
              <h3 className="text-lg font-medium text-gray-800 mb-2">No donations found</h3>
              <p className="text-gray-600">No donations match your current filters.</p>
            </div>
          )}
        </div>
      </div>

      {/* Donation Details Modal */}
      {selectedDonation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-800">Donation Details</h3>
                <button
                  onClick={() => setSelectedDonation(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                {/* Donor Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-gray-900 mb-3">Donor Information</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Name</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedDonation.donorName}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Email</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedDonation.donorEmail}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Privacy</label>
                      <p className="mt-1 text-sm text-gray-900">
                        {selectedDonation.isAnonymous ? 'Anonymous Donation' : 'Public Donation'}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Type</label>
                      <p className="mt-1 text-sm text-gray-900">
                        {selectedDonation.isRecurring ? `Recurring (${selectedDonation.frequency})` : 'One-time'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Donation Details */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-gray-900 mb-3">Donation Details</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Amount</label>
                      <p className="mt-1 text-lg font-bold text-green-600">€{selectedDonation.amount}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Project</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedDonation.project}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Status</label>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedDonation.status)}`}>
                        {selectedDonation.status}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Payment Method</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedDonation.paymentMethod}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Date</label>
                      <p className="mt-1 text-sm text-gray-900">{formatDate(selectedDonation.date)}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Transaction ID</label>
                      <p className="mt-1 text-sm text-gray-900 font-mono">{selectedDonation.transactionId}</p>
                    </div>
                  </div>
                </div>

                {/* Message */}
                {selectedDonation.message && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-lg font-medium text-gray-900 mb-3">Donor Message</h4>
                    <p className="text-gray-700 italic">"{selectedDonation.message}"</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex space-x-4 pt-4 border-t border-gray-200">
                  {selectedDonation.status === 'completed' && (
                    <button
                      onClick={() => downloadReceipt(selectedDonation)}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Download Receipt
                    </button>
                  )}
                  <button
                    onClick={() => sendThankYou(selectedDonation)}
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Send Thank You
                  </button>
                  <button
                    onClick={() => setSelectedDonation(null)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonationsPage;