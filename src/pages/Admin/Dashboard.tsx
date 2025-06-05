import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Users, 
  Building2, 
  DollarSign, 
  Activity, 
  Shield, 
  AlertTriangle, 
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
  User,
  BarChart3,
  ChevronDown,
  Filter,
  Calendar,
  ArrowUpDown,
  FileText,
  CheckCircle,
  XCircle,
  AlertCircle,
  Info,
  RefreshCw,
  Globe,
  Lock,
  Database,
  Wifi,
  Monitor,
  Smartphone,
  MapPin,
  Clock,
  Trash2,
  Edit,
  Plus,
  TrendingDown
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
}

interface Transaction {
  id: string;
  from: string;
  to: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  cause: string;
  type: 'donation' | 'withdrawal' | 'transfer';
}

interface SystemAlert {
  id: string;
  type: 'security' | 'system' | 'user' | 'financial';
  message: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  resolved: boolean;
}

interface SecurityLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  ip: string;
  device: string;
  status: 'success' | 'failed' | 'blocked';
  location: string;
}

interface Report {
  id: string;
  name: string;
  type: 'financial' | 'user' | 'security' | 'impact';
  generatedDate: string;
  status: 'ready' | 'generating' | 'failed';
  size: string;
  description: string;
}

const AdminDashboard: React.FC = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAlerts, setShowAlerts] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [selectedTransactions, setSelectedTransactions] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState('7d');

  // Données mockées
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
    }
  ];

  const transactions: Transaction[] = [
    {
      id: 'TXN001',
      from: 'Ahmed Ben Ali',
      to: 'Association Espoir',
      amount: 500,
      date: '2024-06-03',
      status: 'completed',
      cause: 'Éducation des enfants',
      type: 'donation'
    },
    {
      id: 'TXN002',
      from: 'Fatima El Kadi',
      to: 'Fondation Avenir',
      amount: 250,
      date: '2024-06-02',
      status: 'pending',
      cause: 'Aide alimentaire',
      type: 'donation'
    },
    {
      id: 'TXN003',
      from: 'Omar Benali',
      to: 'Association Espoir',
      amount: 1000,
      date: '2024-06-01',
      status: 'completed',
      cause: 'Santé publique',
      type: 'donation'
    },
    {
      id: 'TXN004',
      from: 'Association Espoir',
      to: 'Compte bancaire',
      amount: 800,
      date: '2024-05-30',
      status: 'completed',
      cause: 'Retrait de fonds',
      type: 'withdrawal'
    },
    {
      id: 'TXN005',
      from: 'Khalid Mansouri',
      to: 'Fondation Avenir',
      amount: 750,
      date: '2024-05-29',
      status: 'failed',
      cause: 'Aide médicale',
      type: 'donation'
    }
  ];

  const alerts: SystemAlert[] = [
    {
      id: 'ALT001',
      type: 'security',
      message: 'Tentative de connexion suspecte détectée pour l\'association Fondation Avenir',
      timestamp: '2024-06-03 14:30',
      severity: 'high',
      resolved: false
    },
    {
      id: 'ALT002',
      type: 'financial',
      message: 'Transaction importante en attente de validation (1000 MAD)',
      timestamp: '2024-06-03 12:15',
      severity: 'medium',
      resolved: false
    },
    {
      id: 'ALT003',
      type: 'user',
      message: 'Nouvelle demande d\'inscription d\'association en attente',
      timestamp: '2024-06-03 10:45',
      severity: 'low',
      resolved: true
    }
  ];

  const securityLogs: SecurityLog[] = [
    {
      id: 'SEC001',
      timestamp: '2024-06-03 14:30',
      user: 'fondation.avenir@org.ma',
      action: 'Tentative de connexion',
      ip: '192.168.1.100',
      device: 'Chrome 123 / Windows',
      status: 'blocked',
      location: 'Casablanca, Maroc'
    },
    {
      id: 'SEC002',
      timestamp: '2024-06-03 13:15',
      user: 'admin@wecare.ma',
      action: 'Connexion admin',
      ip: '10.0.0.1',
      device: 'Firefox 115 / macOS',
      status: 'success',
      location: 'Rabat, Maroc'
    },
    {
      id: 'SEC003',
      timestamp: '2024-06-03 12:45',
      user: 'ahmed.benali@gmail.com',
      action: 'Modification profil',
      ip: '41.140.1.50',
      device: 'Safari 16 / iOS',
      status: 'success',
      location: 'Marrakech, Maroc'
    }
  ];

  const reports: Report[] = [
    {
      id: 'RPT001',
      name: 'Rapport Financier Mensuel',
      type: 'financial',
      generatedDate: '2024-06-01',
      status: 'ready',
      size: '2.3 MB',
      description: 'Analyse détaillée des transactions du mois de mai 2024'
    },
    {
      id: 'RPT002',
      name: 'Audit de Sécurité',
      type: 'security',
      generatedDate: '2024-05-28',
      status: 'ready',
      size: '1.8 MB',
      description: 'Rapport complet sur les événements de sécurité'
    },
    {
      id: 'RPT003',
      name: 'Statistiques Utilisateurs',
      type: 'user',
      generatedDate: '2024-05-25',
      status: 'generating',
      size: '—',
      description: 'Analyse démographique et comportementale des utilisateurs'
    },
    {
      id: 'RPT004',
      name: 'Impact Social Q1',
      type: 'impact',
      generatedDate: '2024-04-01',
      status: 'ready',
      size: '4.1 MB',
      description: 'Mesure de l\'impact social des donations du premier trimestre'
    }
  ];

  // Statistiques calculées
  const stats = {
    totalUsers: users.length,
    totalDonors: users.filter(u => u.type === 'donateur').length,
    totalAssociations: users.filter(u => u.type === 'association').length,
    pendingApprovals: users.filter(u => u.status === 'pending').length,
    totalTransactions: transactions.length,
    totalAmount: transactions.reduce((sum, t) => sum + t.amount, 0),
    completedTransactions: transactions.filter(t => t.status === 'completed').length,
    pendingTransactions: transactions.filter(t => t.status === 'pending').length,
    unresolvedAlerts: alerts.filter(a => !a.resolved).length,
    criticalAlerts: alerts.filter(a => a.severity === 'critical' && !a.resolved).length
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      suspended: 'bg-red-100 text-red-800',
      completed: 'bg-green-100 text-green-800',
      failed: 'bg-red-100 text-red-800',
      blocked: 'bg-red-100 text-red-800',
      success: 'bg-green-100 text-green-800',
      ready: 'bg-green-100 text-green-800',
      generating: 'bg-blue-100 text-blue-800'
    };
    return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  const getSeverityColor = (severity: string) => {
    const colors = {
      low: 'text-blue-600',
      medium: 'text-yellow-600',
      high: 'text-orange-600',
      critical: 'text-red-600'
    };
    return colors[severity as keyof typeof colors] || 'text-gray-600';
  };

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.to.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.cause.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || transaction.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleTabClick = (tabId: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab(tabId);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Utilisateurs
                </dt>
                <dd className="text-2xl font-bold text-gray-900">{stats.totalUsers}</dd>
              </dl>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-green-600 font-medium">+12%</span>
            <span className="text-gray-500 ml-2">ce mois</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Collecté
                </dt>
                <dd className="text-2xl font-bold text-gray-900">{stats.totalAmount.toLocaleString()} MAD</dd>
              </dl>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-green-600 font-medium">+8%</span>
            <span className="text-gray-500 ml-2">ce mois</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Building2 className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Associations Actives
                </dt>
                <dd className="text-2xl font-bold text-gray-900">{stats.totalAssociations}</dd>
              </dl>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-yellow-600 font-medium">{stats.pendingApprovals}</span>
            <span className="text-gray-500 ml-2">en attente</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Alertes Actives
                </dt>
                <dd className="text-2xl font-bold text-gray-900">{stats.unresolvedAlerts}</dd>
              </dl>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-red-600 font-medium">{stats.criticalAlerts}</span>
            <span className="text-gray-500 ml-2">critiques</span>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Transactions Récentes</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {transactions.slice(0, 5).map((transaction) => (
              <div key={transaction.id} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      {transaction.from} → {transaction.to}
                    </p>
                    <p className="text-sm text-gray-500">{transaction.cause}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {transaction.amount} MAD
                    </p>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(transaction.status)}`}>
                      {transaction.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Alertes Système</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {alerts.slice(0, 5).map((alert) => (
              <div key={alert.id} className="p-6">
                <div className="flex items-start">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <span className={`text-xs font-semibold ${getSeverityColor(alert.severity)}`}>
                        {alert.type.toUpperCase()}
                      </span>
                      {!alert.resolved && (
                        <span className="ml-2 h-2 w-2 bg-red-400 rounded-full"></span>
                      )}
                    </div>
                    <p className="text-sm text-gray-900 mt-1">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{alert.timestamp}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderTransactions = () => (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher par nom, cause..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="all">Tous les statuts</option>
              <option value="completed">Complétées</option>
              <option value="pending">En attente</option>
              <option value="failed">Échouées</option>
            </select>

            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="7d">7 derniers jours</option>
              <option value="30d">30 derniers jours</option>
              <option value="90d">3 derniers mois</option>
              <option value="1y">Dernière année</option>
            </select>
          </div>

          <div className="flex space-x-2">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Exporter
            </button>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Transactions ({filteredTransactions.length})
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID Transaction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  De → Vers
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Montant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cause
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {transaction.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>
                      <div className="font-medium">{transaction.from}</div>
                      <div className="text-gray-500">→ {transaction.to}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {transaction.amount.toLocaleString()} MAD
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {transaction.cause}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(transaction.date).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(transaction.status)}`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-red-600 hover:text-red-900 mr-3">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-900">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      {/* Security Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Shield className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Système Sécurisé
                </dt>
                <dd className="text-lg font-bold text-green-600">Actif</dd>
              </dl>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            Dernière vérification: il y a 5 min
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Alertes en cours
                </dt>
                <dd className="text-2xl font-bold text-gray-900">3</dd>
              </dl>
            </div>
          </div>
          <div className="mt-4 text-sm text-yellow-600">
            2 moyennes, 1 élevée
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Lock className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Connexions bloquées
                </dt>
                <dd className="text-2xl font-bold text-gray-900">12</dd>
              </dl>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            Aujourd'hui
          </div>
        </div>
      </div>

      {/* Recent Security Events */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">Événements de Sécurité Récents</h3>
          <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <RefreshCw className="h-4 w-4 mr-2" />
            Actualiser
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilisateur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  IP / Localisation
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Appareil
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {securityLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {log.timestamp}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {log.user}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {log.action}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div>
                      <div className="flex items-center">
                        <Globe className="h-4 w-4 mr-1" />
                        {log.ip}
                      </div>
                      <div className="flex items-center text-xs text-gray-400">
                        <MapPin className="h-3 w-3 mr-1" />
                        {log.location}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      {log.device.includes('iOS') || log.device.includes('Android') ? (
                        <Smartphone className="h-4 w-4 mr-2 text-gray-400" />
                      ) : (
                        <Monitor className="h-4 w-4 mr-2 text-gray-400" />
                      )}
                      {log.device}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(log.status)}`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-red-600 hover:text-red-900 mr-3">
                      <Eye className="h-4 w-4" />
                    </button>
                    {log.status === 'failed' && (
                      <button className="text-red-600 hover:text-red-900">
                        <Lock className="h-4 w-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Active Alerts */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Alertes de Sécurité Actives</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {alerts.filter(alert => !alert.resolved).map((alert) => (
            <div key={alert.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    {alert.severity === 'critical' && <AlertCircle className="h-5 w-5 text-red-500" />}
                    {alert.severity === 'high' && <AlertTriangle className="h-5 w-5 text-orange-500" />}
                    {alert.severity === 'medium' && <Info className="h-5 w-5 text-yellow-500" />}
                    {alert.severity === 'low' && <CheckCircle className="h-5 w-5 text-blue-500" />}
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="flex items-center">
                      <span className={`text-sm font-semibold ${getSeverityColor(alert.severity)}`}>
                        {alert.type.toUpperCase()} - {alert.severity.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-900 mt-1">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{alert.timestamp}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50">
                    Investiguer
                  </button>
                  <button className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-white bg-green-600 hover:bg-green-700">
                    Résoudre
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      {/* Report Generation */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-medium text-gray-900">Génération de Rapports</h3>
          <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700">
            <Plus className="h-4 w-4 mr-2" />
            Nouveau Rapport
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="border border-gray-200 rounded-lg p-4 hover:border-red-300 cursor-pointer">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div className="ml-3">
                <h4 className="text-sm font-medium text-gray-900">Rapport Financier</h4>
                <p className="text-xs text-gray-500">Analyse des transactions</p>
              </div>
            </div>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 hover:border-red-300 cursor-pointer">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600" />
              <div className="ml-3">
                <h4 className="text-sm font-medium text-gray-900">Rapport Utilisateurs</h4>
                <p className="text-xs text-gray-500">Statistiques d'engagement</p>
              </div>
            </div>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 hover:border-red-300 cursor-pointer">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-purple-600" />
              <div className="ml-3">
                <h4 className="text-sm font-medium text-gray-900">Audit Sécurité</h4>
                <p className="text-xs text-gray-500">Événements de sécurité</p>
              </div>
            </div>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 hover:border-red-300 cursor-pointer">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-indigo-600" />
              <div className="ml-3">
                <h4 className="text-sm font-medium text-gray-900">Impact Social</h4>
                <p className="text-xs text-gray-500">Mesure d'impact</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Métriques Clés</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Taux de conversion donations</span>
              <span className="text-sm font-medium text-gray-900">84.2%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{width: '84.2%'}}></div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Satisfaction utilisateurs</span>
              <span className="text-sm font-medium text-gray-900">92.1%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{width: '92.1%'}}></div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Rétention mensuelle</span>
              <span className="text-sm font-medium text-gray-900">76.8%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-purple-600 h-2 rounded-full" style={{width: '76.8%'}}></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Tendances du Mois</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
                <span className="text-sm text-gray-900">Nouveaux donateurs</span>
              </div>
              <span className="text-sm font-medium text-green-600">+23%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
                <span className="text-sm text-gray-900">Volume de donations</span>
              </div>
              <span className="text-sm font-medium text-green-600">+18%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <TrendingDown className="h-5 w-5 text-red-500 mr-2" />
                <span className="text-sm text-gray-900">Taux d'annulation</span>
              </div>
              <span className="text-sm font-medium text-red-600">-5%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
                <span className="text-sm text-gray-900">Associations actives</span>
              </div>
              <span className="text-sm font-medium text-green-600">+12%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Rapports Disponibles</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nom du Rapport
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date de Génération
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Taille
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{report.name}</div>
                      <div className="text-sm text-gray-500">{report.description}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {report.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(report.generatedDate).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {report.size}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(report.status)}`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      {report.status === 'ready' && (
                        <button className="text-blue-600 hover:text-blue-900">
                          <Download className="h-4 w-4" />
                        </button>
                      )}
                      <button className="text-gray-600 hover:text-gray-900">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Admin avec Dropdown */}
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
              {/* Notifications */}
              <button 
                onClick={() => setShowAlerts(!showAlerts)}
                className="relative p-2 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                <Bell className="h-6 w-6" />
                {stats.unresolvedAlerts > 0 && (
                  <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white" />
                )}
              </button>
              
              {/* Profile Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  className="flex items-center space-x-3 hover:bg-gray-50 rounded-lg p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">AD</span>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium text-gray-900">Admin</div>
                    <div className="text-xs text-gray-500">Administrateur</div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showProfileDropdown ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {showProfileDropdown && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <Link 
                      to="/admin/profile"
                      onClick={() => setShowProfileDropdown(false)}
                      className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      <User className="w-4 h-4 mr-3 text-gray-400" />
                      Mon Profil
                    </Link>
                    
                    <button 
                      onClick={() => {
                        setActiveTab('reports');
                        setShowProfileDropdown(false);
                      }}
                      className="flex items-center w-full px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      <BarChart3 className="w-4 h-4 mr-3 text-gray-400" />
                      Impact Report
                    </button>
                    
                    <button className="flex items-center w-full px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                      <Settings className="w-4 h-4 mr-3 text-gray-400" />
                      Paramètres
                    </button>
                    
                    <hr className="my-2 border-gray-200" />
                    
                    <button className="flex items-center w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors">
                      <LogOut className="w-4 h-4 mr-3 text-red-500" />
                      Déconnexion
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Overlay pour fermer le dropdown */}
        {showProfileDropdown && (
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setShowProfileDropdown(false)}
          ></div>
        )}
      </header>

      {/* Alerts Dropdown */}
      {showAlerts && (
        <div className="absolute top-16 right-4 w-96 bg-white shadow-xl rounded-lg border z-50">
          <div className="p-4 border-b">
            <h3 className="text-lg font-semibold">Alertes Système</h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {alerts.slice(0, 5).map((alert) => (
              <div key={alert.id} className="p-4 border-b hover:bg-gray-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${getSeverityColor(alert.severity)}`}>
                      {alert.type.toUpperCase()}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                    <p className="text-xs text-gray-400 mt-2">{alert.timestamp}</p>
                  </div>
                  {!alert.resolved && (
                    <span className="ml-2 h-2 w-2 bg-red-400 rounded-full"></span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'overview', label: 'Vue d\'ensemble', icon: Activity },
              { id: 'users', label: 'Utilisateurs', icon: Users, link: '/admin/users' },
              { id: 'transactions', label: 'Transactions', icon: DollarSign },
              { id: 'security', label: 'Sécurité', icon: Shield },
              { id: 'reports', label: 'Rapports', icon: TrendingUp }
            ].map((tab) => (
              tab.link ? (
                <Link
                  key={tab.id}
                  to={tab.link}
                  className="flex items-center px-3 py-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 transition-colors"
                >
                  <tab.icon className="h-5 w-5 mr-2" />
                  {tab.label}
                </Link>
              ) : (
                <button
                  key={tab.id}
                  onClick={(e) => handleTabClick(tab.id, e)}
                  className={`flex items-center px-3 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-red-500 text-red-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="h-5 w-5 mr-2" />
                  {tab.label}
                </button>
              )
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'transactions' && renderTransactions()}
        {activeTab === 'security' && renderSecurity()}
        {activeTab === 'reports' && renderReports()}
      </main>
    </div>
  );
};

export default AdminDashboard;