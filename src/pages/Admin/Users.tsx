import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Users, 
  Building2, 
  DollarSign, 
  Activity, 
  Shield, 
  TrendingUp, 
  Eye,
  UserCheck,
  UserX,
  Download,
  Bell,
  Settings,
  LogOut,
  Search,
  MoreHorizontal,
  Plus,
  Filter
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  type: 'donateur' | 'association';
  status: 'active' | 'suspended' | 'pending';
  joinDate: string;
  lastActivity: string;
  totalDonations?: number;
  totalReceived?: number;
  avatar?: string;
}

const AdminUsers: React.FC = () => {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const users: User[] = [
    {
      id: '1',
      name: 'Ahmed Ben Ali',
      email: 'ahmed@example.com',
      type: 'donateur',
      status: 'active',
      joinDate: '2024-01-15',
      lastActivity: '2024-06-03',
      totalDonations: 2500
    },
    {
      id: '2',
      name: 'Association Espoir',
      email: 'contact@espoir.org',
      type: 'association',
      status: 'pending',
      joinDate: '2024-05-20',
      lastActivity: '2024-06-02',
      totalReceived: 15000
    },
    {
      id: '3',
      name: 'Fatima El Kadi',
      email: 'fatima@example.com',
      type: 'donateur',
      status: 'active',
      joinDate: '2024-02-10',
      lastActivity: '2024-06-01',
      totalDonations: 1200
    },
    {
      id: '4',
      name: 'Fondation Avenir',
      email: 'info@avenir.org',
      type: 'association',
      status: 'suspended',
      joinDate: '2024-03-05',
      lastActivity: '2024-05-28',
      totalReceived: 8500
    },
    {
      id: '5',
      name: 'Omar Benali',
      email: 'omar.benali@email.com',
      type: 'donateur',
      status: 'active',
      joinDate: '2024-03-20',
      lastActivity: '2024-06-01',
      totalDonations: 750
    },
    {
      id: '6',
      name: 'Association Santé',
      email: 'contact@sante.org',
      type: 'association',
      status: 'active',
      joinDate: '2024-04-10',
      lastActivity: '2024-06-03',
      totalReceived: 5200
    }
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      suspended: 'bg-red-100 text-red-800'
    };
    return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    const matchesType = filterType === 'all' || user.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const stats = {
    totalUsers: users.length,
    totalDonors: users.filter(u => u.type === 'donateur').length,
    totalAssociations: users.filter(u => u.type === 'association').length,
    pendingApprovals: users.filter(u => u.status === 'pending').length,
    activeUsers: users.filter(u => u.status === 'active').length,
    suspendedUsers: users.filter(u => u.status === 'suspended').length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Admin */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                  WeCare Admin
                </h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <Bell className="h-6 w-6" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <Settings className="h-6 w-6" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <LogOut className="h-6 w-6" />
              </button>
              <div className="ml-4 flex items-center">
                <div className="h-8 w-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">A</span>
                </div>
                <span className="ml-3 text-sm font-medium text-gray-700">Admin</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'overview', label: 'Vue d\'ensemble', icon: Activity, path: '/admin/dashboard' },
              { id: 'users', label: 'Utilisateurs', icon: Users, path: '/admin/users' },
              { id: 'transactions', label: 'Transactions', icon: DollarSign, path: '/admin/transactions' },
              { id: 'security', label: 'Sécurité', icon: Shield, path: '/admin/security' },
              { id: 'reports', label: 'Rapports', icon: TrendingUp, path: '/admin/reports' }
            ].map((tab) => (
              <Link
                key={tab.id}
                to={tab.path}
                className={`flex items-center px-3 py-4 text-sm font-medium border-b-2 transition-colors ${
                  location.pathname === tab.path
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-5 w-5 mr-2" />
                {tab.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">✅ Gestion des Utilisateurs</h1>
              <p className="text-gray-600">Gérez tous les donateurs et associations inscrits</p>
            </div>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="h-5 w-5 mr-2" />
              Nouvel utilisateur
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Utilisateurs</p>
                <p className="text-2xl font-bold text-blue-600">{stats.totalUsers}</p>
              </div>
              <div className="text-3xl">👥</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Donateurs</p>
                <p className="text-2xl font-bold text-green-600">{stats.totalDonors}</p>
              </div>
              <div className="text-3xl">💝</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Associations</p>
                <p className="text-2xl font-bold text-purple-600">{stats.totalAssociations}</p>
              </div>
              <div className="text-3xl">🏢</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">En attente</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingApprovals}</p>
              </div>
              <div className="text-3xl">⏳</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rechercher</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Nom ou email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="all">Tous les types</option>
                <option value="donateur">Donateurs</option>
                <option value="association">Associations</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="all">Tous les statuts</option>
                <option value="active">Actif</option>
                <option value="pending">En attente</option>
                <option value="suspended">Suspendu</option>
              </select>
            </div>

            <div className="flex items-end">
              <button className="w-full bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center">
                <Download className="h-5 w-5 mr-2" />
                Exporter
              </button>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">
                Utilisateurs ({filteredUsers.length})
              </h3>
              <div className="flex items-center space-x-2">
                <button className="text-sm text-blue-500 hover:text-blue-600">
                  Tout sélectionner
                </button>
                <button className="text-sm text-red-500 hover:text-red-600">
                  Actions en lot
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-red-500 focus:ring-red-500"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Utilisateur
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Activité
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Montant
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 text-red-500 focus:ring-red-500"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-red-400 to-blue-400 flex items-center justify-center">
                            <span className="text-white font-semibold">
                              {user.name.charAt(0)}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.type === 'donateur' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                      }`}>
                        {user.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(user.status)}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div>Inscrit: {new Date(user.joinDate).toLocaleDateString('fr-FR')}</div>
                      <div>Dernière activité: {new Date(user.lastActivity).toLocaleDateString('fr-FR')}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {user.type === 'donateur' 
                        ? `${user.totalDonations || 0} MAD donnés`
                        : `${user.totalReceived || 0} MAD reçus`
                      }
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900 transition-colors">
                          <Eye className="h-5 w-5" />
                        </button>
                        <button className="text-green-600 hover:text-green-900 transition-colors">
                          <UserCheck className="h-5 w-5" />
                        </button>
                        <button className="text-red-600 hover:text-red-900 transition-colors">
                          <UserX className="h-5 w-5" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900 transition-colors">
                          <MoreHorizontal className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👥</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun utilisateur trouvé</h3>
              <p className="text-gray-500">Essayez d'ajuster vos filtres de recherche.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminUsers;