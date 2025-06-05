import React, { useState, useEffect } from 'react';
import { 
  Shield,
  AlertTriangle,
  Eye,
  Lock,
  Unlock,
  Ban,
  CheckCircle,
  XCircle,
  Clock,
  Globe,
  User,
  ArrowLeft,
  RefreshCw,
  Filter,
  Search,
  Download,
  Settings,
  Activity,
  Zap,
  FileText,
  Bell,
  Database,
  Server,
  Wifi,
  UserX,
  MapPin
} from 'lucide-react';

interface SecurityAlert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  timestamp: string;
  ip: string;
  user?: string;
  action: string;
  status: 'new' | 'acknowledged' | 'resolved';
  location: string;
}

interface LoginAttempt {
  id: string;
  timestamp: string;
  ip: string;
  userAgent: string;
  email: string;
  status: 'success' | 'failed' | 'blocked';
  location: string;
  riskScore: number;
}

interface BlockedIP {
  id: string;
  ip: string;
  reason: string;
  blockedAt: string;
  attempts: number;
  status: 'active' | 'expired';
  expiresAt: string;
}

const AdminSecurity: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'alerts' | 'logs' | 'blocked' | 'settings'>('dashboard');
  const [refreshInterval, setRefreshInterval] = useState(30); // secondes
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // États en temps réel
  const [systemStatus, setSystemStatus] = useState({
    status: 'healthy',
    uptime: '99.98%',
    activeThreats: 3,
    blockedIPs: 15,
    activeUsers: 247,
    lastIncident: '2024-11-28T14:30:00'
  });

  const securityAlerts: SecurityAlert[] = [
    {
      id: '1',
      type: 'critical',
      title: 'Tentatives de connexion suspectes détectées',
      description: 'Plus de 50 tentatives de connexion échouées depuis la même IP en 5 minutes',
      timestamp: '2024-12-03T15:45:00',
      ip: '185.220.101.42',
      action: 'IP bloquée automatiquement',
      status: 'new',
      location: 'Russie'
    },
    {
      id: '2',
      type: 'warning',
      title: 'Connexion depuis une nouvelle localisation',
      description: 'Administrateur connecté depuis un pays inhabituel',
      timestamp: '2024-12-03T14:20:00',
      ip: '203.134.55.78',
      user: 'admin@wecare.org',
      action: 'Vérification 2FA requise',
      status: 'acknowledged',
      location: 'Singapour'
    },
    {
      id: '3',
      type: 'info',
      title: 'Mise à jour de sécurité installée',
      description: 'Patch de sécurité système appliqué avec succès',
      timestamp: '2024-12-03T02:00:00',
      ip: 'localhost',
      action: 'Redémarrage système programmé',
      status: 'resolved',
      location: 'Serveur'
    },
    {
      id: '4',
      type: 'warning',
      title: 'Accès API inhabituel',
      description: 'Volume d\'appels API 300% supérieur à la normale',
      timestamp: '2024-12-03T13:15:00',
      ip: '142.250.191.78',
      action: 'Rate limiting activé',
      status: 'new',
      location: 'États-Unis'
    }
  ];

  const loginAttempts: LoginAttempt[] = [
    {
      id: '1',
      timestamp: '2024-12-03T15:45:00',
      ip: '185.220.101.42',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      email: 'admin@wecare.org',
      status: 'blocked',
      location: 'Russie',
      riskScore: 95
    },
    {
      id: '2',
      timestamp: '2024-12-03T15:42:00',
      ip: '203.134.55.78',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X)',
      email: 'sarah.johnson@wecare.org',
      status: 'success',
      location: 'Singapour',
      riskScore: 25
    },
    {
      id: '3',
      timestamp: '2024-12-03T15:40:00',
      ip: '92.169.45.123',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS)',
      email: 'marie@wecare.org',
      status: 'success',
      location: 'France',
      riskScore: 5
    },
    {
      id: '4',
      timestamp: '2024-12-03T15:38:00',
      ip: '45.142.214.89',
      userAgent: 'curl/7.68.0',
      email: 'admin@wecare.org',
      status: 'failed',
      location: 'Inconnu',
      riskScore: 85
    }
  ];

  const blockedIPs: BlockedIP[] = [
    {
      id: '1',
      ip: '185.220.101.42',
      reason: 'Attaque par force brute',
      blockedAt: '2024-12-03T15:45:00',
      attempts: 52,
      status: 'active',
      expiresAt: '2024-12-04T15:45:00'
    },
    {
      id: '2',
      ip: '91.240.118.177',
      reason: 'Activité suspecte',
      blockedAt: '2024-12-03T12:30:00',
      attempts: 28,
      status: 'active',
      expiresAt: '2024-12-04T12:30:00'
    },
    {
      id: '3',
      ip: '45.142.214.89',
      reason: 'Scan de vulnérabilités',
      blockedAt: '2024-12-03T10:15:00',
      attempts: 156,
      status: 'active',
      expiresAt: '2024-12-05T10:15:00'
    }
  ];

  // Simulation du refresh automatique
  useEffect(() => {
    const interval = setInterval(() => {
      setLastRefresh(new Date());
      // Ici vous ajouteriez la logique pour récupérer les nouvelles données
    }, refreshInterval * 1000);

    return () => clearInterval(interval);
  }, [refreshInterval]);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      case 'warning':
        return <Zap className="w-5 h-5 text-yellow-600" />;
      case 'info':
        return <CheckCircle className="w-5 h-5 text-blue-600" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const getAlertBadge = (type: string) => {
    switch (type) {
      case 'critical':
        return <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">Critique</span>;
      case 'warning':
        return <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Attention</span>;
      case 'info':
        return <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">Info</span>;
      default:
        return <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">Inconnu</span>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Succès</span>;
      case 'failed':
        return <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">Échec</span>;
      case 'blocked':
        return <span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">Bloqué</span>;
      default:
        return <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">Inconnu</span>;
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-red-600 bg-red-100';
    if (score >= 50) return 'text-yellow-600 bg-yellow-100';
    if (score >= 20) return 'text-blue-600 bg-blue-100';
    return 'text-green-600 bg-green-100';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => window.history.back()}
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Retour
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Sécurité & Monitoring</h1>
                <p className="text-gray-600">
                  Dernière mise à jour : {lastRefresh.toLocaleTimeString('fr-FR')}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={refreshInterval}
                onChange={(e) => setRefreshInterval(Number(e.target.value))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              >
                <option value={10}>Refresh 10s</option>
                <option value={30}>Refresh 30s</option>
                <option value={60}>Refresh 1min</option>
                <option value={300}>Refresh 5min</option>
              </select>
              <button
                onClick={() => setLastRefresh(new Date())}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Actualiser
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Système Status Bar */}
        <div className="mb-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-3 ${
                  systemStatus.status === 'healthy' ? 'bg-green-500' : 'bg-red-500'
                }`}></div>
                <span className="font-medium text-gray-900">
                  Système {systemStatus.status === 'healthy' ? 'Opérationnel' : 'En maintenance'}
                </span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Server className="w-4 h-4 mr-2" />
                Uptime: {systemStatus.uptime}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Activity className="w-4 h-4 mr-2" />
                {systemStatus.activeUsers} utilisateurs actifs
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <span className="flex items-center text-red-600">
                <AlertTriangle className="w-4 h-4 mr-1" />
                {systemStatus.activeThreats} menaces actives
              </span>
              <span className="flex items-center text-purple-600">
                <Ban className="w-4 h-4 mr-1" />
                {systemStatus.blockedIPs} IPs bloquées
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-8 border-b border-gray-200 mb-8">
          {[
            { id: 'dashboard', label: 'Vue d\'ensemble', icon: Shield },
            { id: 'alerts', label: 'Alertes', icon: AlertTriangle },
            { id: 'logs', label: 'Logs de connexion', icon: FileText },
            { id: 'blocked', label: 'IPs bloquées', icon: Ban },
            { id: 'settings', label: 'Paramètres', icon: Settings }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.id === 'alerts' && (
                <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {securityAlerts.filter(a => a.status === 'new').length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Security Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Menaces Bloquées',
                  value: '1,247',
                  change: '+12%',
                  trend: 'up',
                  icon: Shield,
                  color: 'text-red-600',
                  bgColor: 'bg-red-100'
                },
                {
                  title: 'Connexions Sécurisées',
                  value: '98.7%',
                  change: '+2.1%',
                  trend: 'up',
                  icon: Lock,
                  color: 'text-green-600',
                  bgColor: 'bg-green-100'
                },
                {
                  title: 'IPs Surveillées',
                  value: '2,847',
                  change: '+156',
                  trend: 'up',
                  icon: Globe,
                  color: 'text-blue-600',
                  bgColor: 'bg-blue-100'
                },
                {
                  title: 'Incidents Résolus',
                  value: '99.2%',
                  change: '+0.3%',
                  trend: 'up',
                  icon: CheckCircle,
                  color: 'text-purple-600',
                  bgColor: 'bg-purple-100'
                }
              ].map((metric, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                      <metric.icon className={`w-6 h-6 ${metric.color}`} />
                    </div>
                    <span className={`text-sm font-medium ${
                      metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-2xl font-bold text-gray-900">{metric.value}</h3>
                    <p className="text-gray-600 text-sm">{metric.title}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Alertes Récentes */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Alertes Récentes</h3>
                  <button className="text-blue-600 hover:text-blue-800 text-sm">
                    Voir tout
                  </button>
                </div>
                <div className="space-y-4">
                  {securityAlerts.slice(0, 3).map((alert) => (
                    <div key={alert.id} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg">
                      {getAlertIcon(alert.type)}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-gray-900 text-sm truncate">
                            {alert.title}
                          </p>
                          {getAlertBadge(alert.type)}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {alert.ip} • {new Date(alert.timestamp).toLocaleString('fr-FR')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tentatives de Connexion */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Connexions Récentes</h3>
                  <button className="text-blue-600 hover:text-blue-800 text-sm">
                    Voir tout
                  </button>
                </div>
                <div className="space-y-4">
                  {loginAttempts.slice(0, 3).map((attempt) => (
                    <div key={attempt.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${
                          attempt.status === 'success' ? 'bg-green-500' :
                          attempt.status === 'failed' ? 'bg-red-500' : 'bg-purple-500'
                        }`}></div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">
                            {attempt.email}
                          </p>
                          <p className="text-xs text-gray-500">
                            {attempt.ip} • {attempt.location}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(attempt.status)}
                        <p className="text-xs text-gray-500 mt-1">
                          Risk: {attempt.riskScore}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Autres onglets simplifiés pour l'exemple */}
        {activeTab !== 'dashboard' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {activeTab === 'alerts' && 'Gestion des Alertes'}
              {activeTab === 'logs' && 'Logs de Connexion'}
              {activeTab === 'blocked' && 'IPs Bloquées'}
              {activeTab === 'settings' && 'Paramètres de Sécurité'}
            </h3>
            <p className="text-gray-600 mb-8">
              Cette section affiche le contenu complet de l'onglet {activeTab}.
            </p>
            <div className="text-4xl mb-4">
              {activeTab === 'alerts' && '🚨'}
              {activeTab === 'logs' && '📋'}
              {activeTab === 'blocked' && '🚫'}
              {activeTab === 'settings' && '⚙️'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSecurity;