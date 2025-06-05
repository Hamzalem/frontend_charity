import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  Calendar,
  Users,
  Target,
  DollarSign,
  FileText,
  Filter,
  Search,
  RefreshCw,
  Eye,
  ArrowLeft,
  PieChart,
  Activity
} from 'lucide-react';

interface Report {
  id: string;
  title: string;
  type: 'financial' | 'user' | 'donation' | 'activity';
  period: string;
  generatedDate: string;
  status: 'ready' | 'generating' | 'failed';
  size: string;
  downloads: number;
}

const AdminReports: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'reports' | 'analytics'>('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('last-month');
  const [reportType, setReportType] = useState('all');

  const reports: Report[] = [
    {
      id: '1',
      title: 'Rapport Financier Mensuel',
      type: 'financial',
      period: 'Novembre 2024',
      generatedDate: '2024-12-01',
      status: 'ready',
      size: '2.4 MB',
      downloads: 15
    },
    {
      id: '2',
      title: 'Analyse des Utilisateurs',
      type: 'user',
      period: 'Q4 2024',
      generatedDate: '2024-11-28',
      status: 'ready',
      size: '1.8 MB',
      downloads: 8
    },
    {
      id: '3',
      title: 'Rapport de Donations',
      type: 'donation',
      period: 'Semaine 48',
      generatedDate: '2024-11-30',
      status: 'generating',
      size: '-',
      downloads: 0
    },
    {
      id: '4',
      title: 'Activité Plateforme',
      type: 'activity',
      period: 'Novembre 2024',
      generatedDate: '2024-11-29',
      status: 'ready',
      size: '3.1 MB',
      downloads: 22
    }
  ];

  const analytics = [
    {
      title: 'Revenus Totaux',
      value: '€2,847,932',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Nouveaux Utilisateurs',
      value: '1,247',
      change: '+8.2%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Donations Actives',
      value: '847',
      change: '-2.1%',
      trend: 'down',
      icon: Target,
      color: 'text-orange-600'
    },
    {
      title: 'Taux d\'Engagement',
      value: '94.2%',
      change: '+5.7%',
      trend: 'up',
      icon: Activity,
      color: 'text-purple-600'
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'financial': return <DollarSign className="w-5 h-5" />;
      case 'user': return <Users className="w-5 h-5" />;
      case 'donation': return <Target className="w-5 h-5" />;
      case 'activity': return <Activity className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready':
        return <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Prêt</span>;
      case 'generating':
        return <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">En cours</span>;
      case 'failed':
        return <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">Échec</span>;
      default:
        return <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">Inconnu</span>;
    }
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
                <h1 className="text-2xl font-bold text-gray-900">Rapports & Analytics</h1>
                <p className="text-gray-600">Génération et analyse des données</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Nouveau Rapport
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex space-x-8 border-b border-gray-200 mb-8">
          {[
            { id: 'overview', label: 'Vue d\'ensemble', icon: BarChart3 },
            { id: 'reports', label: 'Rapports', icon: FileText },
            { id: 'analytics', label: 'Analytics', icon: PieChart }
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
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Analytics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {analytics.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${item.color.replace('text', 'bg').replace('600', '100')}`}>
                      <item.icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <span className={`text-sm font-medium flex items-center ${
                      item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <TrendingUp className={`w-4 h-4 mr-1 ${item.trend === 'down' ? 'rotate-180' : ''}`} />
                      {item.change}
                    </span>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-2xl font-bold text-gray-900">{item.value}</h3>
                    <p className="text-gray-600 text-sm">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions Rapides</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <DollarSign className="w-8 h-8 text-green-600 mr-3" />
                  <div className="text-left">
                    <h4 className="font-medium text-gray-900">Rapport Financier</h4>
                    <p className="text-sm text-gray-600">Générer rapport mensuel</p>
                  </div>
                </button>
                <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <Users className="w-8 h-8 text-blue-600 mr-3" />
                  <div className="text-left">
                    <h4 className="font-medium text-gray-900">Analyse Utilisateurs</h4>
                    <p className="text-sm text-gray-600">Rapport d'activité</p>
                  </div>
                </button>
                <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <Target className="w-8 h-8 text-orange-600 mr-3" />
                  <div className="text-left">
                    <h4 className="font-medium text-gray-900">Suivi Donations</h4>
                    <p className="text-sm text-gray-600">Rapport hebdomadaire</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Rechercher un rapport..."
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">Tous les types</option>
                    <option value="financial">Financier</option>
                    <option value="user">Utilisateurs</option>
                    <option value="donation">Donations</option>
                    <option value="activity">Activité</option>
                  </select>
                  <select
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="last-week">Dernière semaine</option>
                    <option value="last-month">Dernier mois</option>
                    <option value="last-quarter">Dernier trimestre</option>
                    <option value="last-year">Dernière année</option>
                  </select>
                </div>
                <button className="flex items-center px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Actualiser
                </button>
              </div>
            </div>

            {/* Reports List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Rapports Disponibles</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Rapport
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Période
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Statut
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Taille
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Téléchargements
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
                          <div className="flex items-center">
                            <div className="flex-shrink-0 mr-3">
                              {getTypeIcon(report.type)}
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">
                                {report.title}
                              </div>
                              <div className="text-sm text-gray-500">
                                Généré le {new Date(report.generatedDate).toLocaleDateString('fr-FR')}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {report.period}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(report.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {report.size}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {report.downloads}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 hover:text-blue-900 transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button 
                              className={`transition-colors ${
                                report.status === 'ready' 
                                  ? 'text-green-600 hover:text-green-900' 
                                  : 'text-gray-400 cursor-not-allowed'
                              }`}
                              disabled={report.status !== 'ready'}
                            >
                              <Download className="w-4 h-4" />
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
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {/* Chart Placeholder */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tendances des Revenus</h3>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Graphique de tendances</p>
                  <p className="text-sm text-gray-400">Intégration Chart.js à venir</p>
                </div>
              </div>
            </div>

            {/* Additional Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition par Région</h3>
                <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <PieChart className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Graphique en secteurs</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Activité Utilisateurs</h3>
                <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Activity className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Graphique d'activité</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReports;