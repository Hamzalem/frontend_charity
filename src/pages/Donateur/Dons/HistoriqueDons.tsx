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
  Menu,
  Calendar,
  Filter,
  Download,
  Eye,
  MapPin,
  Target,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowUpRight,
  TrendingUp,
  X,
  CreditCard,
  Smartphone,
  ArrowLeft,
  Info,
  RefreshCw
} from 'lucide-react';

interface Donation {
  id: string;
  date: string;
  amount: number;
  cause: string;
  association: string;
  status: 'completed' | 'pending' | 'failed';
  frequency: 'unique' | 'mensuel' | 'trimestriel';
  paymentMethod: string;
  isAnonymous: boolean;
  message?: string;
  impact: {
    description: string;
    beneficiaries: number;
  };
  receipt: string;
}

interface FilterOptions {
  status: string;
  frequency: string;
  dateRange: string;
  minAmount: string;
  maxAmount: string;
}

const HistoriqueDons: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);

  const [donations] = useState<Donation[]>([
    {
      id: '1',
      date: '2024-11-15',
      amount: 250,
      cause: 'Urgence Maroc - Séisme',
      association: 'Croissant Rouge Marocain',
      status: 'completed',
      frequency: 'unique',
      paymentMethod: 'Carte Bancaire',
      isAnonymous: false,
      message: 'Courage aux familles touchées',
      impact: {
        description: 'Aide à 5 familles sinistrées',
        beneficiaries: 25
      },
      receipt: 'RCU-2024-001'
    },
    {
      id: '2', 
      date: '2024-11-01',
      amount: 100,
      cause: 'Éducation pour Tous',
      association: 'Association Marocaine d\'Éducation',
      status: 'completed',
      frequency: 'mensuel',
      paymentMethod: 'Mobile Money',
      isAnonymous: true,
      impact: {
        description: 'Fournitures scolaires pour 10 enfants',
        beneficiaries: 10
      },
      receipt: 'RCU-2024-002'
    },
    {
      id: '3',
      date: '2024-10-20',
      amount: 500,
      cause: 'Accès à l\'Eau Potable',
      association: 'Water for All Morocco',
      status: 'completed',
      frequency: 'unique',
      paymentMethod: 'Virement Bancaire',
      isAnonymous: false,
      message: 'Pour un accès équitable à l\'eau',
      impact: {
        description: 'Contribution au forage d\'un puits',
        beneficiaries: 150
      },
      receipt: 'RCU-2024-003'
    },
    {
      id: '4',
      date: '2024-10-10',
      amount: 75,
      cause: 'Santé Maternelle',
      association: 'Fondation Lalla Salma',
      status: 'pending',
      frequency: 'trimestriel',
      paymentMethod: 'PayPal',
      isAnonymous: false,
      impact: {
        description: 'En cours de traitement',
        beneficiaries: 0
      },
      receipt: 'RCU-2024-004'
    }
  ]);

  const [filters, setFilters] = useState<FilterOptions>({
    status: 'all',
    frequency: 'all',
    dateRange: 'all',
    minAmount: '',
    maxAmount: ''
  });

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'completed':
        return {
          label: 'Complété',
          icon: <CheckCircle className="h-4 w-4" />,
          color: 'text-green-600 bg-green-100'
        };
      case 'pending':
        return {
          label: 'En attente',
          icon: <Clock className="h-4 w-4" />,
          color: 'text-yellow-600 bg-yellow-100'
        };
      case 'failed':
        return {
          label: 'Échec',
          icon: <AlertCircle className="h-4 w-4" />,
          color: 'text-red-600 bg-red-100'
        };
      default:
        return {
          label: 'Inconnu',
          icon: <AlertCircle className="h-4 w-4" />,
          color: 'text-gray-600 bg-gray-100'
        };
    }
  };

  const getPaymentIcon = (method: string) => {
    switch (method.toLowerCase()) {
      case 'carte bancaire':
        return <CreditCard className="h-4 w-4" />;
      case 'mobile money':
        return <Smartphone className="h-4 w-4" />;
      case 'paypal':
        return <CreditCard className="h-4 w-4" />;
      default:
        return <Building2 className="h-4 w-4" />;
    }
  };

  const filteredDonations = donations.filter(donation => {
    if (filters.status !== 'all' && donation.status !== filters.status) return false;
    if (filters.frequency !== 'all' && donation.frequency !== filters.frequency) return false;
    if (filters.minAmount && donation.amount < parseFloat(filters.minAmount)) return false;
    if (filters.maxAmount && donation.amount > parseFloat(filters.maxAmount)) return false;
    return true;
  });

  const totalDonated = donations
    .filter(d => d.status === 'completed')
    .reduce((sum, d) => sum + d.amount, 0);

  const totalBeneficiaries = donations
    .filter(d => d.status === 'completed')
    .reduce((sum, d) => sum + d.impact.beneficiaries, 0);

  const downloadReceipt = (donation: Donation) => {
    const link = document.createElement('a');
    link.href = `data:text/plain;charset=utf-8,Reçu fiscal - Don de ${donation.amount} MAD à ${donation.association}`;
    link.download = `recu-${donation.receipt}.txt`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-gifall-green to-gifall-green-dark rounded-lg flex items-center justify-center">
                  <Heart className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">WeCare</span>
              </Link>
            </div>

            {/* Navigation Desktop */}
            <nav className="hidden md:flex space-x-8">
              <Link to="/donateur/dashboard" className="text-gray-600 hover:text-gifall-green font-medium transition-colors">
                Dashboard
              </Link>
              <Link to="/donateur/dons/nouveau" className="text-gray-600 hover:text-gifall-green font-medium transition-colors">
                Faire un Don
              </Link>
              <Link to="/donateur/browse-causes" className="text-gray-600 hover:text-gifall-green font-medium transition-colors">
                Browse Causes
              </Link>
              <Link to="/donateur/impact" className="text-gray-600 hover:text-gifall-green font-medium transition-colors">
                Mon Impact
              </Link>
              <Link to="/donateur/dons/historique" className="text-gifall-green font-medium border-b-2 border-gifall-green">
                Historique
              </Link>
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:text-gifall-green transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              </button>

              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-gifall-green transition-colors"
                >
                  <User className="h-5 w-5" />
                  <span className="hidden sm:block font-medium">Sarah Johnson</span>
                  <ChevronDown className="h-4 w-4" />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                    <Link to="/donateur/profil" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
                      <User className="h-4 w-4 mr-2" />
                      Mon Profil
                    </Link>
                    <Link to="/donateur/dashboard" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
                      <Settings className="h-4 w-4 mr-2" />
                      Paramètres
                    </Link>
                    <hr className="my-2" />
                    <button className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50">
                      <LogOut className="h-4 w-4 mr-2" />
                      Déconnexion
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-gifall-green"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link to="/donateur/dashboard" className="block px-3 py-2 text-gray-600 hover:text-gifall-green font-medium">
                Dashboard
              </Link>
              <Link to="/donateur/dons/nouveau" className="block px-3 py-2 text-gray-600 hover:text-gifall-green font-medium">
                Faire un Don
              </Link>
              <Link to="/donateur/browse-causes" className="block px-3 py-2 text-gray-600 hover:text-gifall-green font-medium">
                Browse Causes
              </Link>
              <Link to="/donateur/impact" className="block px-3 py-2 text-gray-600 hover:text-gifall-green font-medium">
                Mon Impact
              </Link>
              <Link to="/donateur/dons/historique" className="block px-3 py-2 text-gifall-green font-medium bg-gifall-green/10">
                Historique
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gifall-green to-gifall-green-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Historique de mes Dons</h1>
              <p className="text-xl text-green-100">
                Suivez l'impact de votre générosité et revivez vos moments de partage
              </p>
            </div>
            <div className="mt-6 md:mt-0">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="bg-gifall-yellow text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors inline-flex items-center"
              >
                <Filter className="h-5 w-5 mr-2" />
                Filtres
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center">
              <div className="bg-gifall-green p-3 rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Donné</p>
                <p className="text-2xl font-bold text-gray-900">{totalDonated.toLocaleString()} MAD</p>
                <p className="text-sm text-green-600 font-medium">+250 MAD ce mois</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center">
              <div className="bg-gifall-yellow p-3 rounded-lg">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Dons Effectués</p>
                <p className="text-2xl font-bold text-gray-900">{donations.length}</p>
                <p className="text-sm text-green-600 font-medium">+1 ce mois</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center">
              <div className="bg-blue-500 p-3 rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Vies Impactées</p>
                <p className="text-2xl font-bold text-gray-900">{totalBeneficiaries}</p>
                <p className="text-sm text-green-600 font-medium">+25 ce mois</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center">
              <div className="bg-purple-500 p-3 rounded-lg">
                <RefreshCw className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Dons Récurrents</p>
                <p className="text-2xl font-bold text-gray-900">
                  {donations.filter(d => d.frequency !== 'unique').length}
                </p>
                <p className="text-sm text-green-600 font-medium">Actifs</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Filtres de Recherche</h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                >
                  <option value="all">Tous les statuts</option>
                  <option value="completed">Complété</option>
                  <option value="pending">En attente</option>
                  <option value="failed">Échec</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Fréquence</label>
                <select
                  value={filters.frequency}
                  onChange={(e) => setFilters({...filters, frequency: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                >
                  <option value="all">Toutes les fréquences</option>
                  <option value="unique">Don unique</option>
                  <option value="mensuel">Mensuel</option>
                  <option value="trimestriel">Trimestriel</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Montant min (MAD)</label>
                <input
                  type="number"
                  value={filters.minAmount}
                  onChange={(e) => setFilters({...filters, minAmount: e.target.value})}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Montant max (MAD)</label>
                <input
                  type="number"
                  value={filters.maxAmount}
                  onChange={(e) => setFilters({...filters, maxAmount: e.target.value})}
                  placeholder="∞"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                />
              </div>

              <div className="flex items-end">
                <button
                  onClick={() => setFilters({
                    status: 'all',
                    frequency: 'all',
                    dateRange: 'all',
                    minAmount: '',
                    maxAmount: ''
                  })}
                  className="w-full px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Réinitialiser
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Donations List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">
              Mes Donations ({filteredDonations.length})
            </h2>
          </div>

          <div className="divide-y divide-gray-200">
            {filteredDonations.length > 0 ? (
              filteredDonations.map((donation) => {
                const statusInfo = getStatusInfo(donation.status);
                return (
                  <div key={donation.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">{donation.cause}</h3>
                            <p className="text-gray-600 mb-2">{donation.association}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                {new Date(donation.date).toLocaleDateString('fr-FR')}
                              </span>
                              <span className="flex items-center">
                                {getPaymentIcon(donation.paymentMethod)}
                                <span className="ml-1">{donation.paymentMethod}</span>
                              </span>
                              <span className="text-gray-400">ID: {donation.receipt}</span>
                            </div>
                          </div>
                          
                          <div className="text-right flex-shrink-0 ml-6">
                            <p className="text-2xl font-bold text-gifall-green">{donation.amount} MAD</p>
                            <div className="flex items-center justify-end space-x-2 mt-2">
                              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                                {statusInfo.icon}
                                <span className="ml-1">{statusInfo.label}</span>
                              </div>
                              {donation.frequency !== 'unique' && (
                                <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                  {donation.frequency}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {donation.message && (
                          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600 mb-1">Message</p>
                            <p className="text-gray-800 italic">"{donation.message}"</p>
                          </div>
                        )}

                        <div className="bg-green-50 rounded-lg p-4 mb-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <Target className="h-4 w-4 text-green-600" />
                            <p className="text-sm font-medium text-green-800">Impact Réalisé</p>
                          </div>
                          <p className="text-green-700">{donation.impact.description}</p>
                          {donation.impact.beneficiaries > 0 && (
                            <p className="text-sm text-green-600 mt-1">
                              {donation.impact.beneficiaries} bénéficiaires directs
                            </p>
                          )}
                        </div>

                        <div className="flex items-center space-x-4">
                          <button
                            onClick={() => setSelectedDonation(donation)}
                            className="text-gifall-green hover:text-gifall-green-dark font-medium text-sm flex items-center"
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Voir Détails
                          </button>
                          {donation.status === 'completed' && (
                            <button
                              onClick={() => downloadReceipt(donation)}
                              className="text-gray-600 hover:text-gray-800 font-medium text-sm flex items-center"
                            >
                              <Download className="h-4 w-4 mr-1" />
                              Télécharger Reçu
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-12 text-center">
                <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun don trouvé</h3>
                <p className="text-gray-600 mb-6">
                  Aucun don ne correspond à vos critères de recherche.
                </p>
                <button
                  onClick={() => {
                    setFilters({
                      status: 'all',
                      frequency: 'all',
                      dateRange: 'all',
                      minAmount: '',
                      maxAmount: ''
                    });
                  }}
                  className="bg-gifall-green text-white px-4 py-2 rounded-lg hover:bg-gifall-green-dark transition-colors mr-4"
                >
                  Réinitialiser les filtres
                </button>
                <Link
                  to="/donateur/dons/nouveau"
                  className="bg-gifall-yellow text-gray-900 px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
                >
                  Faire un Don
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-gifall-green to-gifall-green-dark rounded-xl text-white p-6">
            <h3 className="text-xl font-bold mb-2">Continuer à Donner</h3>
            <p className="text-green-100 mb-4">
              Découvrez de nouvelles causes à soutenir et multipliez votre impact.
            </p>
            <Link
              to="/donateur/dons/nouveau"
              className="inline-flex items-center bg-white text-gifall-green px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Faire un Don
              <ArrowUpRight className="h-4 w-4 ml-2" />
            </Link>
          </div>

          <div className="bg-gradient-to-r from-gifall-yellow to-yellow-400 rounded-xl text-gray-900 p-6">
            <h3 className="text-xl font-bold mb-2">Suivre mon Impact</h3>
            <p className="text-yellow-800 mb-4">
              Découvrez comment vos dons changent des vies au quotidien.
            </p>
            <Link
              to="/donateur/impact"
              className="inline-flex items-center bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Voir l'Impact
              <ArrowUpRight className="h-4 w-4 ml-2" />
            </Link>
          </div>
        </div>
      </main>

      {/* Modal détails donation */}
      {selectedDonation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Détails du Don</h3>
                <button
                  onClick={() => setSelectedDonation(null)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Référence</p>
                    <p className="font-medium">{selectedDonation.receipt}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Montant</p>
                    <p className="font-medium text-gifall-green text-lg">{selectedDonation.amount} MAD</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Date</p>
                    <p className="font-medium">{new Date(selectedDonation.date).toLocaleDateString('fr-FR')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Statut</p>
                    <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${getStatusInfo(selectedDonation.status).color}`}>
                      {getStatusInfo(selectedDonation.status).icon}
                      <span className="ml-1">{getStatusInfo(selectedDonation.status).label}</span>
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Cause</p>
                  <p className="font-medium text-gray-900">{selectedDonation.cause}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Association</p>
                  <p className="font-medium text-gray-900">{selectedDonation.association}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Fréquence</p>
                    <p className="font-medium text-gray-900 capitalize">{selectedDonation.frequency}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Mode de paiement</p>
                    <div className="flex items-center">
                      {getPaymentIcon(selectedDonation.paymentMethod)}
                      <span className="ml-2 font-medium text-gray-900">{selectedDonation.paymentMethod}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Don anonyme</p>
                  <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${
                    selectedDonation.isAnonymous ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {selectedDonation.isAnonymous ? 'Oui' : 'Non'}
                  </span>
                </div>

                {selectedDonation.message && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Message personnel</p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-800 italic">"{selectedDonation.message}"</p>
                    </div>
                  </div>
                )}

                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <div className="flex items-center space-x-2 mb-3">
                    <Target className="h-5 w-5 text-green-600" />
                    <p className="font-medium text-green-800">Impact de votre don</p>
                  </div>
                  <p className="text-green-700 mb-2">{selectedDonation.impact.description}</p>
                  {selectedDonation.impact.beneficiaries > 0 && (
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-green-600" />
                      <p className="text-sm text-green-600 font-medium">
                        {selectedDonation.impact.beneficiaries} personnes directement aidées
                      </p>
                    </div>
                  )}
                </div>

                {/* Informations fiscales */}
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center space-x-2 mb-3">
                    <Info className="h-5 w-5 text-blue-600" />
                    <p className="font-medium text-blue-800">Avantage fiscal</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-blue-700">Montant déductible</p>
                      <p className="font-bold text-blue-900">{Math.floor(selectedDonation.amount * 0.8)} MAD</p>
                    </div>
                    <div>
                      <p className="text-blue-700">Réduction d'impôt (70%)</p>
                      <p className="font-bold text-green-600">{Math.floor(selectedDonation.amount * 0.8 * 0.7)} MAD</p>
                    </div>
                  </div>
                  <p className="text-xs text-blue-600 mt-2">
                    Coût réel après réduction: {selectedDonation.amount - Math.floor(selectedDonation.amount * 0.8 * 0.7)} MAD
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4">
                  {selectedDonation.status === 'completed' && (
                    <button
                      onClick={() => downloadReceipt(selectedDonation)}
                      className="flex-1 flex items-center justify-center px-4 py-3 bg-gifall-green text-white rounded-lg hover:bg-gifall-green-dark transition-colors"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Télécharger le reçu fiscal
                    </button>
                  )}
                  <Link
                    to="/donateur/dons/nouveau"
                    onClick={() => setSelectedDonation(null)}
                    className="flex-1 flex items-center justify-center px-4 py-3 border border-gifall-green text-gifall-green rounded-lg hover:bg-gifall-green hover:text-white transition-colors"
                  >
                    <Heart className="h-4 w-4 mr-2" />
                    Refaire un don similaire
                  </Link>
                </div>

                {/* Partage d'impact */}
                <div className="bg-gradient-to-r from-gifall-yellow/20 to-yellow-100 rounded-lg p-4 border border-yellow-200">
                  <div className="flex items-center space-x-2 mb-2">
                    <Trophy className="h-4 w-4 text-yellow-600" />
                    <p className="font-medium text-yellow-800">Partagez votre impact</p>
                  </div>
                  <p className="text-sm text-yellow-700 mb-3">
                    Inspirez d'autres personnes en partageant votre action généreuse sur les réseaux sociaux.
                  </p>
                  <button className="text-sm bg-gifall-yellow text-gray-900 px-3 py-2 rounded-lg hover:bg-yellow-400 transition-colors font-medium">
                    Partager cet impact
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

export default HistoriqueDons;